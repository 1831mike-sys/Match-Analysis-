import PageHeader from '@/components/PageHeader';
import { isSupabaseConfigured } from '@/lib/supabase';

export default function DatabasePage() {
  return (
    <div>
      <PageHeader title="Database" subtitle="Connection status and storage usage" />
      <div className="card p-5">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-semibold text-white">Supabase project</div>
            <div className="text-xs text-slate-500">PostgreSQL — teams, matches, observations, patterns</div>
          </div>
          <span className={`badge ${isSupabaseConfigured ? 'badge-green' : 'badge-amber'}`}>
            {isSupabaseConfigured ? 'Connected' : 'Not connected'}
          </span>
        </div>
        {!isSupabaseConfigured && (
          <p className="mt-4 text-sm text-slate-400">
            Set <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> in
            Netlify's environment variables (see <code>docs/NETLIFY_DEPLOYMENT.md</code>) and
            run the migrations in <code>database/migrations/</code> against your Supabase
            project. Until then every screen shows labelled sample data.
          </p>
        )}
      </div>
    </div>
  );
}
