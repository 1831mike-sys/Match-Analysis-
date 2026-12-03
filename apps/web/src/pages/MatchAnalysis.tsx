import PageHeader from '@/components/PageHeader';
import SampleDataBanner from '@/components/SampleDataBanner';
import { sampleMatches } from '@/lib/sampleData';

const STATUS_STYLE: Record<string, string> = {
  waiting: 'badge-slate',
  queued: 'badge-slate',
  processing: 'badge-amber',
  completed: 'badge-green',
  failed: 'badge-amber',
  paused: 'badge-slate',
  needs_verification: 'badge-amber',
};

export default function MatchAnalysis() {
  return (
    <div>
      <PageHeader title="Match Analysis" subtitle="Per-match processing status and results" />
      <SampleDataBanner />
      <div className="space-y-3">
        {sampleMatches.map((m) => (
          <div key={m.id} className="card flex items-center justify-between p-4">
            <div>
              <div className="font-semibold text-slate-200">Match {m.matchNumber}</div>
              <div className="text-xs text-slate-500">
                Red: {m.redTeams.join(', ')} · Blue: {m.blueTeams.join(', ')}
              </div>
            </div>
            <span className={`badge ${STATUS_STYLE[m.processingStatus]}`}>{m.processingStatus}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
