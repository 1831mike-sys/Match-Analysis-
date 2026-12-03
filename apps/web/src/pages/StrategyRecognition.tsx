import PageHeader from '@/components/PageHeader';
import SampleDataBanner from '@/components/SampleDataBanner';

export default function StrategyRecognition() {
  return (
    <div>
      <PageHeader title="Strategy Recognition" subtitle="Confidence-based recurring behaviour patterns" />
      <SampleDataBanner />
      <div className="card p-6 text-sm text-slate-500">
        No matches have been processed yet, so no patterns have been detected. Patterns only
        surface here once they recur across multiple matches with sufficient confidence — a
        single match never sets a team's permanent playing style.
      </div>
    </div>
  );
}
