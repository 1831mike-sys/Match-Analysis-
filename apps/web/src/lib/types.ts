// Shared domain types for the 1831M Team Intelligence web app.
// Canonical versions of these types (shared with workers) live in
// packages/shared-types — kept in sync manually until a build-time
// codegen step is added (see docs/ARCHITECTURE.md).

export type ConfidenceLevel = 'low' | 'medium' | 'high';

export interface Team {
  id: string;
  number: string;
  name: string;
  organization?: string;
  eventIds: string[];
  profileCompleteness: number; // 0-100, derived from matches with verified evidence
}

export interface EventRecord {
  id: string;
  name: string;
  date: string;
  location?: string;
  teamCount: number;
  matchCount: number;
  matchesAnalysed: number;
}

export interface MatchRecord {
  id: string;
  eventId: string;
  matchNumber: string;
  redTeams: string[];
  blueTeams: string[];
  videoSourceId?: string;
  processingStatus: JobStatus;
  recordedAt?: string;
}

export type JobStatus =
  | 'waiting'
  | 'queued'
  | 'processing'
  | 'completed'
  | 'failed'
  | 'paused'
  | 'needs_verification';

export interface VideoSource {
  id: string;
  kind: 'direct_camera' | 'youtube_live' | 'uploaded_file';
  label: string;
  status: 'connected' | 'disconnected' | 'error' | 'not_configured';
  matchId?: string;
}

export interface TacticalPattern {
  id: string;
  teamId: string;
  category: 'autonomous' | 'offense' | 'defense' | 'endgame' | 'positioning';
  label: string;
  description: string;
  confidence: ConfidenceLevel;
  supportingMatchCount: number;
  observationCount: number;
}

export interface TeamStrengthWeakness {
  id: string;
  teamId: string;
  kind: 'strength' | 'weakness';
  label: string;
  evidenceSummary: string;
  confidence: ConfidenceLevel;
  supportingMatchIds: string[];
}

export interface ProcessingQueueSummary {
  waiting: number;
  queued: number;
  processing: number;
  completed: number;
  failed: number;
  needsVerification: number;
  freeQuotaRemainingSeconds: number | null; // null = unknown / not configured
}

export interface InfrastructureStatus {
  provider: string;
  purpose: string;
  configured: boolean;
  freeAllowanceSummary: string;
  usageNote: string;
}
