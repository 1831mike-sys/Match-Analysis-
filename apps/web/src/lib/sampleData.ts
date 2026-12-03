// SAMPLE / SYNTHETIC DATA — FOR INTERFACE TESTING ONLY.
//
// Per project rule #22: synthetic data may be used for interface testing
// only and must be clearly labelled, and fake team profiles must never be
// presented as real competition intelligence. Every screen that renders
// this data must show the "Sample data" banner — see <SampleDataBanner />.
// This module is used automatically whenever Supabase is not configured
// (see src/lib/supabase.ts), so the app is explorable before the database
// is connected.

import type {
  EventRecord,
  InfrastructureStatus,
  MatchRecord,
  ProcessingQueueSummary,
  Team,
  TacticalPattern,
  TeamStrengthWeakness,
  VideoSource,
} from './types';

export const sampleEvents: EventRecord[] = [
  {
    id: 'evt-sample-1',
    name: 'Sample Regional Qualifier',
    date: '2026-01-17',
    location: 'Sample High School',
    teamCount: 24,
    matchCount: 48,
    matchesAnalysed: 0,
  },
];

export const sampleTeams: Team[] = [
  { id: 'team-1831m', number: '1831M', name: 'Sample Team Name', eventIds: ['evt-sample-1'], profileCompleteness: 0 },
  { id: 'team-99999a', number: '99999A', name: 'Sample Opponent', eventIds: ['evt-sample-1'], profileCompleteness: 0 },
];

export const sampleMatches: MatchRecord[] = [
  {
    id: 'match-sample-1',
    eventId: 'evt-sample-1',
    matchNumber: 'Q1',
    redTeams: ['1831M', '12345B'],
    blueTeams: ['99999A', '67890C'],
    processingStatus: 'waiting',
  },
];

export const sampleVideoSources: VideoSource[] = [
  { id: 'vs-cam-1', kind: 'direct_camera', label: 'Field camera 1 (not connected)', status: 'not_configured' },
  { id: 'vs-yt-1', kind: 'youtube_live', label: 'YouTube livestream (not connected)', status: 'not_configured' },
];

export const sampleQueueSummary: ProcessingQueueSummary = {
  waiting: 0,
  queued: 0,
  processing: 0,
  completed: 0,
  failed: 0,
  needsVerification: 0,
  freeQuotaRemainingSeconds: null,
};

export const sampleTacticalPatterns: TacticalPattern[] = [];
export const sampleStrengthsWeaknesses: TeamStrengthWeakness[] = [];

export const infrastructureStatus: InfrastructureStatus[] = [
  {
    provider: 'GitHub',
    purpose: 'Source code, version history, CI (lint/type-check/tests)',
    configured: true,
    freeAllowanceSummary: 'Unlimited Actions minutes on public repos; ~2,000 min/month on private (Free plan compute credit)',
    usageNote: 'Runs tests only — never a video-processing worker.',
  },
  {
    provider: 'Netlify',
    purpose: 'Frontend hosting + lightweight API functions, auto-deployed from GitHub',
    configured: false,
    freeAllowanceSummary: '300 monthly credits covering builds, bandwidth, function invocations (Free plan)',
    usageNote: 'Sites pause for the rest of the billing cycle if the credit limit is hit — no overage charge.',
  },
  {
    provider: 'Supabase',
    purpose: 'Postgres database for teams, matches, observations, tactical profiles',
    configured: false,
    freeAllowanceSummary: '500MB database, 1GB file storage, 5GB egress/month',
    usageNote: 'Free projects pause after 7 days of inactivity and must be manually resumed.',
  },
  {
    provider: 'Hugging Face Spaces (ZeroGPU)',
    purpose: 'Remote GPU inference for detection/tracking/OCR workers',
    configured: false,
    freeAllowanceSummary: '5 minutes of GPU time per day per free account, max 2 hosted Spaces',
    usageNote: 'This is the binding constraint on the whole pipeline — see FREE_INFRASTRUCTURE.md.',
  },
];
