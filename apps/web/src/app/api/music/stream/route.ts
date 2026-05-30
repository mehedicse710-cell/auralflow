export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  if (!id) {
    return Response.json({ error: 'ID is required' }, { status: 400 });
  }

  try {
    // Piped is a great proxy for getting stream URLs
    const response = await fetch(`https://pipedapi.kavin.rocks/streams/${id}`);

    if (!response.ok) {
      throw new Error('Failed to fetch stream info');
    }

    const data = await response.json();

    // Find the best audio stream
    const audioStream = data.audioStreams?.sort((a: any, b: any) => b.bitrate - a.bitrate)[0];

    if (!audioStream) {
      throw new Error('No audio stream found');
    }

    // Return the direct URL or redirect to it
    // In many cases, it's better to return the URL so the client can handle caching/buffering
    return Response.json({ url: audioStream.url });
  } catch (error) {
    console.error('Stream error:', error);
    return Response.json({ error: 'Failed to get stream' }, { status: 500 });
  }
}
