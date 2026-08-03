import { describe, expect, it, vi } from 'vitest';
import { FetchLayerError, FetchLayerYoutube } from '../src';

describe('FetchLayerYoutube', () => {
  it('sends authenticated POST requests to the correct endpoint', async () => {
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
      depth: 1,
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
          depth: 1,
          pages: 2,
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
