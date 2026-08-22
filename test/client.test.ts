import { describe, expect, it, vi } from 'vitest';
import { FetchLayerError, FetchLayerYoutube } from '../src';

describe('FetchLayerYoutube', () => {
  it('sends authenticated POST requests to the comments endpoint', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      statusText: 'OK',
      headers: new Headers({ 'content-type': 'application/json' }),
      json: async () => ({ comments: [{ username: '@viewer', comment: 'Great video!', likes: 42 }] }),
    });

    const client = new FetchLayerYoutube({
      apiKey: 'ss_test_123',
      fetch: fetchMock as unknown as typeof fetch,
    });

    const response = await client.getComments({
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      sort: 'top',
      pages: 2,
    });

    expect(response).toEqual({ comments: [{ username: '@viewer', comment: 'Great video!', likes: 42 }] });
    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.fetchlayer.dev/youtube/comments',
      expect.objectContaining({
        method: 'POST',
        headers: expect.objectContaining({
          Authorization: 'Bearer ss_test_123',
          'Content-Type': 'application/json',
          'User-Agent': '@fetchlayer/youtube',
        }),
        body: JSON.stringify({
          videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
          sort: 'top',
          pages: 2,
        }),
      }),
    );
  });

  it('sends requests to the transcript endpoint', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      statusText: 'OK',
      headers: new Headers({ 'content-type': 'application/json' }),
      json: async () => ({ segments: [{ start: 0, duration: 3.5, text: 'Hello' }], text: 'Hello' }),
    });

    const client = new FetchLayerYoutube({
      apiKey: 'ss_test_123',
      fetch: fetchMock as unknown as typeof fetch,
    });

    const response = await client.getTranscript({
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      language: 'en',
    });

    expect(response.segments).toHaveLength(1);
    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.fetchlayer.dev/youtube/transcript',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({
          videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
          language: 'en',
        }),
      }),
    );
  });

  it('sends requests to the comment replies endpoint', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      statusText: 'OK',
      headers: new Headers({ 'content-type': 'application/json' }),
      json: async () => ({ username: '@viewer', comment: 'Great!', nestedReplies: [] }),
    });

    const client = new FetchLayerYoutube({
      apiKey: 'ss_test_123',
      fetch: fetchMock as unknown as typeof fetch,
    });

    const response = await client.getCommentReplies({
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      commentId: 'Ugz123',
      depth: 1,
    });

    expect(response.username).toBe('@viewer');
    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.fetchlayer.dev/youtube/comments/replies',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({
          videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
          commentId: 'Ugz123',
          depth: 1,
        }),
      }),
    );
  });

  it('throws a FetchLayerError with parsed API details', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 401,
      statusText: 'Unauthorized',
      headers: new Headers({ 'content-type': 'application/json' }),
      json: async () => ({ error: 'Invalid API key' }),
    });

    const client = new FetchLayerYoutube({
      apiKey: 'bad-key',
      fetch: fetchMock as unknown as typeof fetch,
    });

    await expect(
      client.getComments({ videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' }),
    ).rejects.toEqual(
      expect.objectContaining<Partial<FetchLayerError>>({
        name: 'FetchLayerError',
        message: 'Invalid API key',
        status: 401,
      }),
    );
  });
});
