import PageHeader from '@/components/PageHeader';
import { infrastructureStatus } from '@/lib/sampleData';

export default function Settings() {
  return (
    <div>
      <PageHeader title="Settings" subtitle="Connected services and usage limits" />
      <div className="card divide-y divide-navy-700">
        {infrastructureStatus.map((s) => (
          <div key={s.provider} className="flex items-center justify-between p-4">
            <div>
              <div className="text-sm font-semibold text-white">{s.provider}</div>
              <div className="text-xs text-slate-500">{s.purpose}</div>
              <div className="mt-1 text-xs text-slate-500">{s.usageNote}</div>
            </div>
            <span className={`badge ${s.configured ? 'badge-green' : 'badge-amber'}`}>
              {s.configured ? 'Connected' : 'Not connected'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
