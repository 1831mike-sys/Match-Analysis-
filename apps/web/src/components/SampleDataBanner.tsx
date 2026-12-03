import { isSupabaseConfigured } from '@/lib/supabase';

export default function SampleDataBanner() {
  if (isSupabaseConfigured) return null;
  return (
    <div className="mb-4 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-sm text-amber-200">
      <strong className="font-semibold">Sample data.</strong> No database is connected yet, so this
      screen shows synthetic placeholder data for interface testing only — not real team
      intelligence. Connect Supabase (see Settings) to replace it with live data.
    </div>
  );
}
