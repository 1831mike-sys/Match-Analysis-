import { useParams } from 'react-router-dom';
import PageHeader from '@/components/PageHeader';
import SampleDataBanner from '@/components/SampleDataBanner';
import { sampleTeams, sampleTacticalPatterns, sampleStrengthsWeaknesses } from '@/lib/sampleData';

const SECTIONS = [
  'Playing style',
  'Typical strategies',
  'Autonomous behaviour',
  'Offensive behaviour',
  'Defensive behaviour',
  'Endgame behaviour',
  'Movement analysis',
  'Strengths',
  'Weaknesses',
  'Tactical tendencies',
  'Historical changes',
  'Evidence and confidence',
];

export default function TeamProfile() {
  const { teamId } = useParams();
  const team = sampleTeams.find((t) => t.id === teamId) ?? sampleTeams[0];
  const patterns = sampleTacticalPatterns.filter((p) => p.teamId === team.id);
  const strengths = sampleStrengthsWeaknesses.filter((s) => s.teamId === team.id && s.kind === 'strength');
  const weaknesses = sampleStrengthsWeaknesses.filter((s) => s.teamId === team.id && s.kind === 'weakness');

  return (
    <div>
      <PageHeader title={`Team ${team.number}`} subtitle={team.name} />
      <SampleDataBanner />

      {patterns.length === 0 && strengths.length === 0 && weaknesses.length === 0 && (
        <div className="card mb-6 p-5 text-sm text-slate-400">
          No verified match observations yet for this team. A behavioural profile is built
          only from matches with processed video evidence — see{' '}
          <code>docs/TRACKING.md</code> for how confidence is established.
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {SECTIONS.map((s) => (
          <div key={s} className="card p-4">
            <h3 className="mb-2 text-sm font-semibold text-white">{s}</h3>
            <p className="text-sm text-slate-500">No data yet.</p>
          </div>
        ))}
      </div>
    </div>
  );
}
