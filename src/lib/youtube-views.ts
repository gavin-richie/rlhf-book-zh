import "server-only";

/**
 * Fetch YouTube view count for a video ID.
 * Returns undefined on failure.
 */
export async function getYouTubeViews(videoId: string): Promise<number | undefined> {
  try {
    // Use YouTube's oEmbed API (no auth required)
    const res = await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`, {
      next: { revalidate: 3600 }, // Cache for 1 hour
    });
    if (!res.ok) return undefined;
    const data = await res.json();
    return data.view_count ?? undefined;
  } catch {
    return undefined;
  }
}
