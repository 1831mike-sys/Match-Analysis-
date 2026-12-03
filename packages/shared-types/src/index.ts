// Shared type definitions.
//
// Currently, apps/web/src/lib/types.ts carries its own copy of these
// types to avoid adding a build-order dependency before the frontend
// build pipeline was proven out (Milestone 1). Once the web app is
// built against this package directly (planned for Milestone 2, once
// the database layer stabilizes these shapes), re-export the real
// definitions from here and update apps/web's tsconfig paths.

export type ConfidenceLevel = 'low' | 'medium' | 'high';

export type JobStatus =
  | 'waiting'
  | 'queued'
  | 'processing'
  | 'completed'
  | 'failed'
  | 'paused'
  | 'needs_verification';
