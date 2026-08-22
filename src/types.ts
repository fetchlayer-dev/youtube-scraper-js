export type YoutubeEndpoint = 'comments' | 'transcript' | 'comments/replies';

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
  limit?: number;
  pages?: number;
}

export interface GetTranscriptParams {
  videoUrl: string;
  language?: string;
}

export interface GetCommentRepliesParams {
  videoUrl: string;
  commentId: string;
  depth?: number;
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

/** A single YouTube comment */
export interface YoutubeComment {
  username?: string;
  comment?: string;
  likes?: number;
  hasReplies?: boolean;
  date?: string;
  /** Only present in /comments/replies responses */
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
  pagesFetched?: number;
  scrapeDurationMs?: number;
}

/** A single transcript segment */
export interface TranscriptSegment {
  start: number;
  duration: number;
  text: string;
}

/** Response from getTranscript */
export interface TranscriptResponse extends BaseResponse {
  videoUrl?: string;
  language?: string;
  segments?: TranscriptSegment[];
  text?: string;
}

/** Response from getCommentReplies */
export interface CommentRepliesResponse extends BaseResponse {
  videoUrl?: string;
  commentId?: string;
  username?: string;
  comment?: string;
  likes?: number;
  hasReplies?: boolean;
  date?: string;
  nestedReplies?: YoutubeComment[];
  depth?: number;
}
