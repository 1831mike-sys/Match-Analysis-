// Returns a summary of the processing_jobs queue from Supabase.
// This is a short, read-only query — well within what a Netlify Function
// should do. It must never perform video decoding, inference, or any
// long-running work itself (see docs/ARCHITECTURE.md).
import type { Handler } from '@netlify/functions';
import { createClient } from '@supabase/supabase-js';

export const handler: Handler = async () => {
  const url = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    return {
      statusCode: 200,
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        configured: false,
        message: 'Supabase is not configured yet. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in Netlify environment variables.',
      }),
    };
  }

  try {
    const supabase = createClient(url, serviceKey);
    const { data, error } = await supabase
      .from('processing_jobs')
      .select('status', { count: 'exact', head: false });

    if (error) throw error;

    const summary: Record<string, number> = {};
    for (const row of data ?? []) {
      const status = (row as { status: string }).status;
      summary[status] = (summary[status] ?? 0) + 1;
    }

    return {
      statusCode: 200,
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ configured: true, summary }),
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ configured: true, error: (err as Error).message }),
    };
  }
};
