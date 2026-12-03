import { describe, expect, it } from 'vitest';

// Mirrors the validator in src/pages/LiveVideo.tsx. Kept here as a pure
// function + test so CI actually exercises logic, not just a build.
function isValidYouTubeUrl(url: string) {
  return /^(https?:\/\/)?(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/live\/)[\w-]+/.test(
    url.trim(),
  );
}

describe('isValidYouTubeUrl', () => {
  it('accepts a standard watch URL', () => {
    expect(isValidYouTubeUrl('https://www.youtube.com/watch?v=abc123')).toBe(true);
  });

  it('accepts a youtu.be short URL', () => {
    expect(isValidYouTubeUrl('https://youtu.be/abc123')).toBe(true);
  });

  it('accepts a /live/ URL', () => {
    expect(isValidYouTubeUrl('https://www.youtube.com/live/abc123')).toBe(true);
  });

  it('rejects a non-YouTube URL', () => {
    expect(isValidYouTubeUrl('https://example.com/watch?v=abc123')).toBe(false);
  });

  it('rejects an empty string', () => {
    expect(isValidYouTubeUrl('')).toBe(false);
  });
});
