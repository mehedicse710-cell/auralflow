export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');

  if (!query) {
    return Response.json({ error: 'Query is required' }, { status: 400 });
  }

  try {
    // Using a public Invidious instance for searching YouTube without API key
    // This is a common technique for "free" music apps
    const response = await fetch(
      `https://invidious.v0id.org/api/v1/search?q=${encodeURIComponent(query)}&type=video`
    );

    if (!response.ok) {
      throw new Error('Failed to fetch from search engine');
    }

    const data = await response.json();

    // Transform data to our Track format
    const tracks = data
      .filter((item: any) => item.type === 'video')
      .map((item: any) => ({
        id: item.videoId,
        title: item.title,
        artist: item.author,
        artwork:
          item.videoThumbnails?.find((t: any) => t.quality === 'maxres')?.url ||
          item.videoThumbnails?.[0]?.url,
        url: `/api/music/stream?id=${item.videoId}`,
        duration: item.lengthSeconds * 1000,
      }));

    return Response.json(tracks);
  } catch (error) {
    console.error('Search error:', error);
    return Response.json({ error: 'Failed to search' }, { status: 500 });
  }
}
