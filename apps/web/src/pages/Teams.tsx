import { Link } from 'react-router-dom';
import PageHeader from '@/components/PageHeader';
import SampleDataBanner from '@/components/SampleDataBanner';
import { sampleTeams } from '@/lib/sampleData';

export default function Teams() {
  return (
    <div>
      <PageHeader title="All Teams" subtitle="Every team observed across connected events" />
      <SampleDataBanner />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {sampleTeams.map((t) => (
          <Link key={t.id} to={`/teams/${t.id}`} className="card block p-4 hover:border-brand-green/50">
            <div className="text-lg font-bold text-white">{t.number}</div>
            <div className="text-sm text-slate-400">{t.name}</div>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-navy-700">
              <div
                className="h-full bg-brand-green"
                style={{ width: `${t.profileCompleteness}%` }}
              />
            </div>
            <div className="mt-1 text-xs text-slate-500">{t.profileCompleteness}% profile complete</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
