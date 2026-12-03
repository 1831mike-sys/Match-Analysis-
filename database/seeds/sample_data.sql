-- SYNTHETIC SEED DATA — for local/dev interface testing only.
-- Do not run this against a production project that holds real event data.
-- Matches the convention in apps/web/src/lib/sampleData.ts.

insert into events (id, name, event_date, location)
values ('00000000-0000-0000-0000-000000000001', 'Sample Regional Qualifier', '2026-01-17', 'Sample High School')
on conflict do nothing;

insert into teams (id, number, name)
values
  ('00000000-0000-0000-0000-000000000011', '1831M', 'Sample Team Name'),
  ('00000000-0000-0000-0000-000000000012', '99999A', 'Sample Opponent')
on conflict (number) do nothing;

insert into event_teams (event_id, team_id) values
  ('00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000011'),
  ('00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000012')
on conflict do nothing;
