export type YoutubeEndpoint = 'comments';

export type CommentSort = 'top' | 'newest';

export type JsonPrimitive = string | number | boolean | null;
export type JsonValue = JsonPrimitive | JsonValue[] | { [key: string]: JsonValue };
export type JsonObject = { [key: string]: JsonValue };

export interface FetchLayerClientOptions {
  apiKey: string;
  baseUrl?: string;
  fetch?: typeof globalThis.fetch;
  userAgent?: string;
  timeoutMs?: number;
}

export interface RequestOptions {
  signal?: AbortSignal;
}

// ---------------------------------------------------------------------------
// Parameter types
// ---------------------------------------------------------------------------

export interface GetCommentsParams {
  videoUrl: string;
  sort?: CommentSort;
  depth?: number;
  pages?: number;
}

// ---------------------------------------------------------------------------
// Response types (derived from live API responses)
// ---------------------------------------------------------------------------

/** Common metadata fields present on most responses */
export interface BaseResponse {
  blocked?: boolean;
  blockReason?: string;
  blockedBodyText?: string;
  pageTitle?: string;
  requestedUrl?: string;
  fetchUrl?: string;
  finalUrl?: string;
  responseStatus?: number;
  scrapedAt?: string;
  transport?: string;
}

/** A single YouTube comment (recursive — may contain nested replies) */
export interface YoutubeComment {
  username?: string;
  comment?: string;
  likes?: number;
  hasReplies?: boolean;
  date?: string;
  nestedReplies?: YoutubeComment[];
}

/** Response from getComments */
export interface CommentsResponse extends BaseResponse {
  entityType?: string;
  videoUrl?: string;
  comments?: YoutubeComment[];
  fetchedCommentCount?: number;
  totalCommentCount?: number;
  sort?: string;
  depth?: number;
  pagesFetched?: number;
  scrapeDurationMs?: number;
}
