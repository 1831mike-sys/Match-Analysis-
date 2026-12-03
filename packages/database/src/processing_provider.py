"""
Processing provider interface.

Any remote compute backend (a Hugging Face Space, a self-hosted
free-tier VM, etc.) implements this interface so the rest of the
application never hard-codes a specific provider. Swapping providers
means writing one new class here, not touching the queue, the database,
or the frontend.

See docs/FREE_INFRASTRUCTURE.md for why no provider here is assumed to
offer unlimited or always-on compute, and for what happens when a
provider's free allowance is exhausted (the job stays queued — the
application never falls back to a paid provider automatically).
"""

from __future__ import annotations

from abc import ABC, abstractmethod
from dataclasses import dataclass
from enum import Enum


class JobStatus(str, Enum):
    WAITING = "waiting"
    QUEUED = "queued"
    PROCESSING = "processing"
    COMPLETED = "completed"
    FAILED = "failed"
    PAUSED = "paused"
    NEEDS_VERIFICATION = "needs_verification"


@dataclass
class ProcessingJob:
    id: str
    video_segment_id: str
    job_type: str  # 'detection' | 'tracking' | 'ocr' | 'behaviour' | 'tactical_analysis'
    status: JobStatus
    retry_count: int = 0
    error_message: str | None = None


class ProcessingProvider(ABC):
    """Base class every remote compute backend must implement."""

    @abstractmethod
    async def check_availability(self) -> bool:
        """Return True if this provider currently has free quota available.

        Implementations must check *actual* remaining allowance (e.g. a
        Hugging Face ZeroGPU daily quota), not just reachability. A
        provider that is reachable but out of free quota must report
        False here so the scheduler leaves jobs queued instead of
        submitting them.
        """
        raise NotImplementedError

    @abstractmethod
    async def submit_job(self, job: ProcessingJob) -> str:
        """Submit a job for processing. Returns a provider-specific handle."""
        raise NotImplementedError

    @abstractmethod
    async def get_job_status(self, job_id: str) -> JobStatus:
        raise NotImplementedError

    @abstractmethod
    async def cancel_job(self, job_id: str) -> None:
        raise NotImplementedError


class NoProviderAvailable(ProcessingProvider):
    """Null-object fallback used when no processing provider is configured
    or all configured providers have exhausted their free quota.

    Jobs submitted here are simply left in the WAITING state — this is
    the explicit, honest "no paid fallback" behaviour required by the
    project spec. It must never silently route to a paid API.
    """

    async def check_availability(self) -> bool:
        return False

    async def submit_job(self, job: ProcessingJob) -> str:
        job.status = JobStatus.WAITING
        return job.id

    async def get_job_status(self, job_id: str) -> JobStatus:
        return JobStatus.WAITING

    async def cancel_job(self, job_id: str) -> None:
        return None
