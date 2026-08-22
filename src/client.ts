import { FetchLayerError } from './errors';
import type {
  CommentRepliesResponse,
  CommentsResponse,
  FetchLayerClientOptions,
  GetCommentRepliesParams,
  GetCommentsParams,
  GetTranscriptParams,
  JsonObject,
  RequestOptions,
  TranscriptResponse,
  YoutubeEndpoint,
} from './types';

const DEFAULT_BASE_URL = 'https://api.fetchlayer.dev/youtube';
const DEFAULT_TIMEOUT_MS = 120_000;

function normalizeBaseUrl(baseUrl: string): string {
  return baseUrl.replace(/\/+$/, '');
}

function ensureFetch(fetchImpl?: typeof globalThis.fetch): typeof globalThis.fetch {
  const resolved = fetchImpl ?? globalThis.fetch;
  if (!resolved) {
    throw new Error('FetchLayer YouTube SDK requires a global fetch implementation or a custom fetch option.');
  }

  return resolved;
}

function mergeSignals(primary: AbortSignal, secondary?: AbortSignal): AbortSignal {
  if (!secondary) {
    return primary;
  }

  if (secondary.aborted) {
    return secondary;
  }

  const controller = new AbortController();

  const abort = () => controller.abort();
  primary.addEventListener('abort', abort, { once: true });
  secondary.addEventListener('abort', abort, { once: true });

  return controller.signal;
}

function buildMessage(status: number, statusText: string, body: unknown): string {
  if (body && typeof body === 'object' && 'error' in body && typeof body.error === 'string') {
    return body.error;
  }

  if (body && typeof body === 'object' && 'message' in body && typeof body.message === 'string') {
    return body.message;
  }

  return `FetchLayer request failed with ${status} ${statusText}`;
}

export class FetchLayerYoutube {
  readonly apiKey: string;
  readonly baseUrl: string;
  readonly userAgent: string;
  readonly timeoutMs: number;

  private readonly fetchImpl: typeof globalThis.fetch;

  constructor(options: FetchLayerClientOptions) {
    if (!options.apiKey?.trim()) {
      throw new Error('FetchLayer API key is required.');
    }

    this.apiKey = options.apiKey.trim();
    this.baseUrl = normalizeBaseUrl(options.baseUrl ?? DEFAULT_BASE_URL);
    this.fetchImpl = ensureFetch(options.fetch);
    this.userAgent = options.userAgent ?? '@fetchlayer/youtube';
    this.timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  }

  async request<TResponse extends object = JsonObject>(
    endpoint: YoutubeEndpoint,
    body: object = {},
    options: RequestOptions = {},
  ): Promise<TResponse> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeoutMs);

    try {
      const response = await this.fetchImpl(`${this.baseUrl}/${endpoint}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'User-Agent': this.userAgent,
        },
        body: JSON.stringify(body),
        signal: mergeSignals(controller.signal, options.signal),
      });

      const contentType = response.headers.get('content-type') ?? '';
      const parsedBody = contentType.includes('application/json')
        ? await response.json()
        : await response.text();

      if (!response.ok) {
        throw new FetchLayerError(buildMessage(response.status, response.statusText, parsedBody), {
          status: response.status,
          statusText: response.statusText,
          body: parsedBody,
        });
      }

      if (typeof parsedBody !== 'object' || parsedBody === null) {
        return { data: parsedBody } as unknown as TResponse;
      }

      return parsedBody as TResponse;
    } finally {
      clearTimeout(timer);
    }
  }

  getComments<TResponse extends object = CommentsResponse>(params: GetCommentsParams, options?: RequestOptions) {
    return this.request<TResponse>('comments', params, options);
  }

  getTranscript<TResponse extends object = TranscriptResponse>(params: GetTranscriptParams, options?: RequestOptions) {
    return this.request<TResponse>('transcript', params, options);
  }

  getCommentReplies<TResponse extends object = CommentRepliesResponse>(params: GetCommentRepliesParams, options?: RequestOptions) {
    return this.request<TResponse>('comments/replies', params, options);
  }
}

export function createYoutubeClient(options: FetchLayerClientOptions): FetchLayerYoutube {
  return new FetchLayerYoutube(options);
}
