import PageHeader from '@/components/PageHeader';
import StatCard from '@/components/StatCard';
import SampleDataBanner from '@/components/SampleDataBanner';
import { sampleEvents, sampleTeams, sampleQueueSummary, infrastructureStatus } from '@/lib/sampleData';

export default function Dashboard() {
  const event = sampleEvents[0];
  const queue = sampleQueueSummary;

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle={event ? `${event.name} — ${event.date}` : 'No event selected'}
      />
      <SampleDataBanner />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard label="Total teams" value={event?.teamCount ?? 0} />
        <StatCard label="Matches analysed" value={`${event?.matchesAnalysed ?? 0} / ${event?.matchCount ?? 0}`} />
        <StatCard label="Active video sources" value={0} hint="Connect a camera or YouTube URL" />
        <StatCard
          label="Processing queue"
          value={queue.waiting + queue.queued + queue.processing}
          hint={`${queue.completed} completed, ${queue.failed} failed`}
        />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="card p-5">
          <h2 className="mb-3 text-sm font-semibold text-white">Free infrastructure status</h2>
          <ul className="space-y-3">
            {infrastructureStatus.map((s) => (
              <li key={s.provider} className="flex items-start justify-between gap-3 text-sm">
                <div>
                  <div className="font-medium text-slate-200">{s.provider}</div>
                  <div className="text-xs text-slate-500">{s.freeAllowanceSummary}</div>
                </div>
                <span className={`badge ${s.configured ? 'badge-green' : 'badge-amber'}`}>
                  {s.configured ? 'Connected' : 'Not connected'}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-slate-500">
            See <code>docs/FREE_INFRASTRUCTURE.md</code> for full details and what happens when an
            allowance is exhausted.
          </p>
        </div>

        <div className="card p-5">
          <h2 className="mb-3 text-sm font-semibold text-white">Teams needing more footage</h2>
          <ul className="space-y-2">
            {sampleTeams.map((t) => (
              <li key={t.id} className="flex items-center justify-between text-sm">
                <span className="text-slate-300">{t.number} — {t.name}</span>
                <span className="text-xs text-slate-500">{t.profileCompleteness}% complete</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
