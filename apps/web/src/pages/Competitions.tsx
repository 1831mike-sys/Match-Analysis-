import PageHeader from '@/components/PageHeader';
import SampleDataBanner from '@/components/SampleDataBanner';
import { sampleEvents } from '@/lib/sampleData';

export default function Competitions() {
  return (
    <div>
      <PageHeader title="Competitions" subtitle="Events, rosters and schedules" />
      <SampleDataBanner />
      <div className="card overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-navy-800 text-xs uppercase text-slate-400">
            <tr>
              <th className="px-4 py-3">Event</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Teams</th>
              <th className="px-4 py-3">Matches analysed</th>
            </tr>
          </thead>
          <tbody>
            {sampleEvents.map((e) => (
              <tr key={e.id} className="border-t border-navy-700">
                <td className="px-4 py-3 font-medium text-slate-200">{e.name}</td>
                <td className="px-4 py-3 text-slate-400">{e.date}</td>
                <td className="px-4 py-3 text-slate-400">{e.teamCount}</td>
                <td className="px-4 py-3 text-slate-400">{e.matchesAnalysed} / {e.matchCount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
