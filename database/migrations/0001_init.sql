-- 1831M Team Intelligence — initial schema
-- Target: Supabase (PostgreSQL). Run via the Supabase SQL editor or CLI
-- (`supabase db push`). Keep migrations forward-only; add new files for
-- changes rather than editing this one once it has run against a project.

create extension if not exists "uuid-ossp";

-- ---------------------------------------------------------------------
-- Core roster / schedule
-- ---------------------------------------------------------------------

create table if not exists events (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  event_date date,
  location text,
  created_at timestamptz not null default now()
);

create table if not exists teams (
  id uuid primary key default uuid_generate_v4(),
  number text not null unique,
  name text,
  organization text,
  created_at timestamptz not null default now()
);

create table if not exists event_teams (
  event_id uuid references events(id) on delete cascade,
  team_id uuid references teams(id) on delete cascade,
  primary key (event_id, team_id)
);

create table if not exists matches (
  id uuid primary key default uuid_generate_v4(),
  event_id uuid references events(id) on delete cascade,
  match_number text not null,
  scheduled_at timestamptz,
  recorded_start_at timestamptz,
  recorded_end_at timestamptz,
  created_at timestamptz not null default now(),
  unique (event_id, match_number)
);

create table if not exists alliances (
  id uuid primary key default uuid_generate_v4(),
  match_id uuid references matches(id) on delete cascade,
  color text not null check (color in ('red', 'blue')),
  unique (match_id, color)
);

create table if not exists alliance_teams (
  alliance_id uuid references alliances(id) on delete cascade,
  team_id uuid references teams(id) on delete cascade,
  station integer, -- 1 or 2 within the alliance
  primary key (alliance_id, team_id)
);

-- ---------------------------------------------------------------------
-- Video input & processing queue
-- ---------------------------------------------------------------------

create table if not exists video_sources (
  id uuid primary key default uuid_generate_v4(),
  kind text not null check (kind in ('direct_camera', 'youtube_live', 'uploaded_file')),
  label text,
  match_id uuid references matches(id) on delete set null,
  status text not null default 'not_configured'
    check (status in ('connected', 'disconnected', 'error', 'not_configured')),
  source_url text, -- never store raw video here; just the reference/URL
  created_at timestamptz not null default now()
);

create table if not exists video_segments (
  id uuid primary key default uuid_generate_v4(),
  video_source_id uuid references video_sources(id) on delete cascade,
  match_id uuid references matches(id) on delete set null,
  segment_start_at timestamptz not null,
  segment_end_at timestamptz not null,
  storage_path text, -- path in object storage, NOT a DB blob
  created_at timestamptz not null default now()
);

create table if not exists processing_jobs (
  id uuid primary key default uuid_generate_v4(),
  video_segment_id uuid references video_segments(id) on delete cascade,
  match_id uuid references matches(id) on delete set null,
  job_type text not null check (job_type in ('detection', 'tracking', 'ocr', 'behaviour', 'tactical_analysis')),
  status text not null default 'waiting'
    check (status in ('waiting', 'queued', 'processing', 'completed', 'failed', 'paused', 'needs_verification')),
  retry_count integer not null default 0,
  error_message text,
  created_at timestamptz not null default now(),
  started_at timestamptz,
  completed_at timestamptz
);

create index if not exists idx_processing_jobs_status on processing_jobs(status);

-- ---------------------------------------------------------------------
-- Computer vision observations
-- ---------------------------------------------------------------------

create table if not exists robot_detections (
  id uuid primary key default uuid_generate_v4(),
  video_segment_id uuid references video_segments(id) on delete cascade,
  frame_timestamp timestamptz not null,
  bbox_x real, bbox_y real, bbox_w real, bbox_h real,
  confidence real not null,
  created_at timestamptz not null default now()
);

create table if not exists tracking_identities (
  id uuid primary key default uuid_generate_v4(),
  video_segment_id uuid references video_segments(id) on delete cascade,
  tracker_local_id integer not null, -- ByteTrack/BoT-SORT local track ID, NOT a team number
  first_seen_at timestamptz not null,
  last_seen_at timestamptz,
  identity_switch_flagged boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists team_identity_verifications (
  id uuid primary key default uuid_generate_v4(),
  tracking_identity_id uuid references tracking_identities(id) on delete cascade,
  team_id uuid references teams(id) on delete set null,
  match_id uuid references matches(id) on delete set null,
  confidence text not null check (confidence in ('low', 'medium', 'high')),
  verified_by_human boolean not null default false,
  verified_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists ocr_observations (
  id uuid primary key default uuid_generate_v4(),
  video_segment_id uuid references video_segments(id) on delete cascade,
  tracking_identity_id uuid references tracking_identities(id) on delete set null,
  observation_type text not null check (
    observation_type in ('team_number', 'scoreboard', 'timer', 'match_number', 'alliance_info', 'match_result')
  ),
  raw_text text not null,
  parsed_value text,
  confidence real not null,
  source_frame_path text,
  frame_timestamp timestamptz not null,
  created_at timestamptz not null default now()
);

create table if not exists movement_trajectories (
  id uuid primary key default uuid_generate_v4(),
  tracking_identity_id uuid references tracking_identities(id) on delete cascade,
  frame_timestamp timestamptz not null,
  screen_x real not null,
  screen_y real not null,
  field_x real, -- null until camera calibration exists for this match
  field_y real,
  created_at timestamptz not null default now()
);

create table if not exists match_events (
  id uuid primary key default uuid_generate_v4(),
  match_id uuid references matches(id) on delete cascade,
  team_id uuid references teams(id) on delete set null,
  event_type text not null, -- e.g. 'score', 'defensive_contact', 'endgame_attempt'
  frame_timestamp timestamptz,
  confidence text not null default 'medium' check (confidence in ('low', 'medium', 'high')),
  evidence_reference text, -- pointer to frame / segment
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Behavioural intelligence (derived, evidence-linked)
-- ---------------------------------------------------------------------

create table if not exists tactical_patterns (
  id uuid primary key default uuid_generate_v4(),
  team_id uuid references teams(id) on delete cascade,
  category text not null check (category in ('autonomous', 'offense', 'defense', 'endgame', 'positioning')),
  label text not null,
  description text,
  confidence text not null check (confidence in ('low', 'medium', 'high')),
  supporting_match_count integer not null default 0,
  observation_count integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists team_strengths_weaknesses (
  id uuid primary key default uuid_generate_v4(),
  team_id uuid references teams(id) on delete cascade,
  kind text not null check (kind in ('strength', 'weakness')),
  label text not null,
  evidence_summary text,
  confidence text not null check (confidence in ('low', 'medium', 'high')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists evidence_references (
  id uuid primary key default uuid_generate_v4(),
  tactical_pattern_id uuid references tactical_patterns(id) on delete cascade,
  strength_weakness_id uuid references team_strengths_weaknesses(id) on delete cascade,
  match_id uuid references matches(id) on delete set null,
  frame_timestamp timestamptz,
  note text,
  created_at timestamptz not null default now(),
  constraint evidence_belongs_to_one check (
    (tactical_pattern_id is not null)::int + (strength_weakness_id is not null)::int = 1
  )
);

create table if not exists analysis_history (
  id uuid primary key default uuid_generate_v4(),
  team_id uuid references teams(id) on delete cascade,
  summary text not null,
  generated_by text not null default 'tactical-ai', -- which worker/model produced this
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Users (if/when auth is added — Supabase Auth manages the actual users table)
-- ---------------------------------------------------------------------

create table if not exists app_users (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role text not null default 'scout' check (role in ('admin', 'scout', 'viewer')),
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Row-level security (enable now; policies added once auth flows are built)
-- ---------------------------------------------------------------------

alter table events enable row level security;
alter table teams enable row level security;
alter table matches enable row level security;
alter table processing_jobs enable row level security;
alter table tactical_patterns enable row level security;
alter table team_strengths_weaknesses enable row level security;

-- Placeholder read policy: authenticated users can read everything.
-- Tighten this once multi-tenant / per-event access rules are defined.
create policy "Authenticated read access" on events for select to authenticated using (true);
create policy "Authenticated read access" on teams for select to authenticated using (true);
create policy "Authenticated read access" on matches for select to authenticated using (true);
create policy "Authenticated read access" on tactical_patterns for select to authenticated using (true);
create policy "Authenticated read access" on team_strengths_weaknesses for select to authenticated using (true);
