import { useState } from 'react';
import PageHeader from '@/components/PageHeader';
import SampleDataBanner from '@/components/SampleDataBanner';
import { sampleTeams } from '@/lib/sampleData';

export default function AllianceCompatibility() {
  const [a, setA] = useState(sampleTeams[0]?.id ?? '');
  const [b, setB] = useState(sampleTeams[1]?.id ?? '');

  return (
    <div>
      <PageHeader title="Alliance Compatibility" subtitle="Evidence-based, not just stats added together" />
      <SampleDataBanner />
      <div className="card p-5">
        <div className="mb-4 flex gap-3">
          <select value={a} onChange={(e) => setA(e.target.value)} className="rounded-lg border border-navy-600 bg-navy-800 px-3 py-2 text-sm text-slate-200">
            {sampleTeams.map((t) => <option key={t.id} value={t.id}>{t.number}</option>)}
          </select>
          <span className="self-center text-slate-500">+</span>
          <select value={b} onChange={(e) => setB(e.target.value)} className="rounded-lg border border-navy-600 bg-navy-800 px-3 py-2 text-sm text-slate-200">
            {sampleTeams.map((t) => <option key={t.id} value={t.id}>{t.number}</option>)}
          </select>
        </div>
        <p className="text-sm text-slate-500">
          Not enough verified match evidence for either team yet to assess complementary
          capabilities, scoring-role overlap, or defensive synergy.
        </p>
      </div>
    </div>
  );
}
