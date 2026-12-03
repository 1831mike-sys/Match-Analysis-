// Lightweight health-check function.
// Netlify Functions are for short, stateless operations only — never a
// video-processing worker. See docs/ARCHITECTURE.md section "Why Netlify
// Functions are not the compute layer".
import type { Handler } from '@netlify/functions';

export const handler: Handler = async () => {
  return {
    statusCode: 200,
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      status: 'ok',
      service: '1831m-team-intelligence-api',
      timestamp: new Date().toISOString(),
    }),
  };
};
