import { useState } from 'react';
import PageHeader from '@/components/PageHeader';
import SampleDataBanner from '@/components/SampleDataBanner';

function isValidYouTubeUrl(url: string) {
  return /^(https?:\/\/)?(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/live\/)[\w-]+/.test(
    url.trim(),
  );
}

export default function LiveVideo() {
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [submitted, setSubmitted] = useState<string | null>(null);
  const valid = isValidYouTubeUrl(youtubeUrl);

  return (
    <div>
      <PageHeader title="Live Video" subtitle="Direct camera feeds and YouTube livestream inputs" />
      <SampleDataBanner />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="card p-5">
          <h2 className="mb-2 text-sm font-semibold text-white">Direct camera / encoder</h2>
          <p className="mb-3 text-sm text-slate-400">
            No stream connected. See <code>docs/VIDEO_INPUTS.md</code> for supported protocols
            (RTMP/RTSP/SRT) and how to point a compatible encoder at the ingestion endpoint.
          </p>
          <span className="badge badge-slate">Not configured</span>
        </div>

        <div className="card p-5">
          <h2 className="mb-2 text-sm font-semibold text-white">YouTube livestream</h2>
          <p className="mb-3 text-sm text-slate-400">
            Enter a livestream URL to preview it. Important: a YouTube embed gives you a
            preview, not frame-level access for computer vision — see the notice below.
          </p>
          <div className="flex gap-2">
            <input
              value={youtubeUrl}
              onChange={(e) => setYoutubeUrl(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              className="w-full rounded-lg border border-navy-600 bg-navy-800 px-3 py-2 text-sm text-slate-200 placeholder-slate-500 focus:border-brand-green focus:outline-none"
            />
            <button
              disabled={!valid}
              onClick={() => setSubmitted(youtubeUrl)}
              className="shrink-0 rounded-lg bg-brand-green px-4 py-2 text-sm font-semibold text-navy-950 disabled:opacity-40"
            >
              Preview
            </button>
          </div>
          {youtubeUrl && !valid && (
            <p className="mt-2 text-xs text-amber-300">That doesn't look like a YouTube video or live URL.</p>
          )}
          {submitted && valid && (
            <div className="mt-4 aspect-video overflow-hidden rounded-lg border border-navy-700">
              <iframe
                className="h-full w-full"
                src={toEmbedUrl(submitted)}
                title="YouTube preview"
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            </div>
          )}
        </div>
      </div>

      <div className="card mt-4 p-5 text-sm text-slate-300">
        <h3 className="mb-2 text-sm font-semibold text-white">Why a YouTube URL alone isn't guaranteed to work for robot tracking</h3>
        <p className="mb-2 text-slate-400">
          YouTube's API terms restrict downloading, caching or storing audiovisual content
          without approval, and prohibit accessing video through anything other than the
          official API. That means an arbitrary livestream URL can be embedded for a human to
          watch, but its frames cannot be pulled into our detection/tracking pipeline through a
          permitted method. The preview above is the officially embedded player — real analysis
          for this match should come from a direct camera feed, or an uploaded recording after
          the match.
        </p>
        <p className="text-xs text-slate-500">Full detail: docs/VIDEO_INPUTS.md</p>
      </div>
    </div>
  );
}

function toEmbedUrl(url: string) {
  const match = url.match(/(?:v=|youtu\.be\/|live\/)([\w-]+)/);
  const id = match?.[1] ?? '';
  return `https://www.youtube.com/embed/${id}`;
}
