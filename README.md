# FetchLayer YouTube SDK for JavaScript & TypeScript

<p align="center">
<a href="https://fetchlayer.dev/youtube-comments-api">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/fetchlayer-dev/youtube-scraper-js/main/assets/banner-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/fetchlayer-dev/youtube-scraper-js/main/assets/banner-light.svg">
  <img alt="FetchLayer for YouTube: official YouTube SDK for JavaScript and TypeScript" src="https://raw.githubusercontent.com/fetchlayer-dev/youtube-scraper-js/main/assets/banner.png" width="100%">
</picture>
</a>
</p>

> YouTube comments scraper & API client: comments, reply threads and transcripts as JSON.

<p align="center">
<a href="https://fetchlayer.dev/"><picture><source media="(prefers-color-scheme: light)" srcset="https://fetchlayer.dev/api/badge/tile/requests.svg?theme=light"><img alt="FetchLayer Requests today (live)" src="https://fetchlayer.dev/api/badge/tile/requests.svg?theme=dark" width="200"></picture></a>&nbsp;
<a href="https://status.fetchlayer.dev/"><picture><source media="(prefers-color-scheme: light)" srcset="https://fetchlayer.dev/api/badge/tile/uptime.svg?theme=light"><img alt="FetchLayer Uptime, 30 days (live)" src="https://fetchlayer.dev/api/badge/tile/uptime.svg?theme=dark" width="200"></picture></a>&nbsp;
<a href="https://fetchlayer.dev/mcp"><picture><source media="(prefers-color-scheme: light)" srcset="https://fetchlayer.dev/api/badge/tile/mcp-tools.svg?theme=light"><img alt="FetchLayer MCP tools (live)" src="https://fetchlayer.dev/api/badge/tile/mcp-tools.svg?theme=dark" width="200"></picture></a>&nbsp;
<a href="https://fetchlayer.dev/documentation"><picture><source media="(prefers-color-scheme: light)" srcset="https://fetchlayer.dev/api/badge/tile/platforms.svg?theme=light"><img alt="FetchLayer Platforms (live)" src="https://fetchlayer.dev/api/badge/tile/platforms.svg?theme=dark" width="200"></picture></a>
</p>

<p align="center">
<a href="https://www.npmjs.com/package/@fetchlayer/youtube"><img alt="npm" src="https://img.shields.io/npm/v/@fetchlayer/youtube"></a>&nbsp;
<a href="https://github.com/fetchlayer-dev/youtube-scraper-js/blob/main/LICENSE"><img alt="license" src="https://img.shields.io/npm/l/@fetchlayer/youtube"></a>&nbsp;
<a href="https://fetchlayer.dev/documentation/youtube"><img alt="docs" src="https://img.shields.io/badge/docs-fetchlayer.dev-111"></a>&nbsp;
<a href="https://www.npmjs.com/package/@fetchlayer/youtube"><img alt="types" src="https://img.shields.io/npm/types/@fetchlayer/youtube"></a>
</p>

The official JavaScript & TypeScript SDK for the [FetchLayer](https://fetchlayer.dev/) YouTube API. FetchLayer is the public-data API for 41 platforms — Reddit, X/Twitter, TikTok, Instagram, YouTube, app-store and Google reviews, ad libraries, storefronts and search — over REST or as an [MCP server](https://fetchlayer.dev/mcp) for AI agents.

Scrape YouTube comments. Pull reply threads. Extract video transcripts. Get likes, authors, and dates. All as clean JSON from a single API — no Google Cloud project, no OAuth, no HTML parsing.

> **Open-source SDK, hosted API.** This package is MIT-licensed. The API requires a free [FetchLayer API key](https://fetchlayer.dev/signin) — 30 free requests, no card, no contract. Pay only for what you use.

---

## Install

```bash
npm install @fetchlayer/youtube
```

```bash
pnpm add @fetchlayer/youtube
```

```bash
yarn add @fetchlayer/youtube
```

## Get your API key

1. Go to [fetchlayer.dev](https://fetchlayer.dev/signin)
2. Sign in with your email
3. Copy your API key from the dashboard

That's it. No credit card. No trial expiration. You get free requests to start, then pay-as-you-go when you need more.

## Quick start

**Use it from your AI agent (no code):**

```bash
npx fetchlayer youtube
```

This finds Claude Code, Codex, Cursor, VS Code, Antigravity, OpenCode and Hermes on your machine, signs you up free and adds the FetchLayer MCP server to each one. Then ask your agent for YouTube data in plain words.

**Use it from code:**

```ts
import { FetchLayerYoutube } from "@fetchlayer/youtube";

const youtube = new FetchLayerYoutube({
  apiKey: process.env.FETCHLAYER_API_KEY!,
});

// Scrape comments from any YouTube video
const comments = await youtube.getComments({
  videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  sort: "top",
  pages: 2,
});

console.log(comments);
```

**That's 4 lines to get structured YouTube comment data.** No Google Cloud setup, no OAuth dance, no broken scrapers.

---

## Why use this instead of scraping YouTube yourself

| Problem | FetchLayer |
| --- | --- |
| HTML structure changes break your parser | You get stable JSON |
| YouTube Data API needs a Google Cloud project + quota | Simple Bearer token, no quota |
| Maintaining scraping infra is a full-time job | `npm install` and done |
| You need comments, replies, AND transcripts | Three endpoints, one SDK |

---

## All methods

```ts
const youtube = new FetchLayerYoutube({ apiKey });
```

| Method | What it does |
| --- | --- |
| `youtube.getComments(params)` | Scrape top-level comments from a video |
| `youtube.getCommentReplies(params)` | Fetch replies to a specific comment |
| `youtube.getTranscript(params)` | Extract video transcript with timestamps |

---

## Examples

### Scrape top comments from a video

```ts
const response = await youtube.getComments({
  videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  sort: "top", // "top" (most liked) or "newest"
  pages: 3,    // scroll for more comments
});

for (const comment of response.comments ?? []) {
  console.log(`${comment.username}: ${comment.comment}`);
  console.log(`  ${comment.likes} likes · ${comment.date}`);
}
```

### Get the latest discussion

```ts
const response = await youtube.getComments({
  videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  sort: "newest",
  pages: 5,
});
```

### Fetch replies to a specific comment

```ts
const thread = await youtube.getCommentReplies({
  videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  commentId: "Ugz...",
  depth: 2,
});

console.log(thread.comment);
for (const reply of thread.nestedReplies ?? []) {
  console.log(`  ↳ @${reply.username}: ${reply.comment}`);
}
```

### Extract a video transcript

```ts
const transcript = await youtube.getTranscript({
  videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  language: "en",
});

console.log(transcript.text);
for (const segment of transcript.segments ?? []) {
  console.log(`[${segment.start}s] ${segment.text}`);
}
```

---

## Error handling

```ts
import { FetchLayerYoutube, FetchLayerError } from "@fetchlayer/youtube";

try {
  const comments = await youtube.getComments({ videoUrl: "https://..." });
} catch (err) {
  if (err instanceof FetchLayerError) {
    console.error(err.status); // 401, 429, etc.
    console.error(err.message); // Human-readable error from the API
  }
}
```

---

## Configuration

```ts
const youtube = new FetchLayerYoutube({
  apiKey: "your-key",     // Required
  baseUrl: "...",         // Default: https://api.fetchlayer.dev/youtube
  timeoutMs: 120000,      // Default: 120s
  fetch: customFetch,    // Default: global fetch (Node 18+)
});
```

---

## What this package is

- **Zero dependencies** — uses native `fetch`, nothing else
- **Dual build** — ESM + CommonJS, works everywhere
- **Fully typed** — TypeScript declarations included
- **Tiny** — under 6 KB bundled
- **Open source** — MIT license, contributions welcome

## How it works

You call FetchLayer → FetchLayer returns structured YouTube comment data as JSON → you use it however you want.

No Google Cloud project.

---

## Pricing

| | |
| --- | --- |
| **Free to start** | 30 free requests on every new account, no card |
| **Pay-as-you-go** | $1.99 per 1,000 requests. Credits never expire. |
| **Subscriptions** | Available for heavy use — predictable pricing at scale |
| **Rate limits** | No fixed limits on the shared API |

No credit card required to start. No monthly commitment. No overages. [Get your API key →](https://fetchlayer.dev/signin)

---

## Use cases

- **Audience research** — find what viewers ask, praise, and complain about in the comments
- **Content research** — discover recurring questions and content requests for your next video
- **Competitive intelligence** — monitor comments on competitor videos and launches
- **Sentiment analysis** — pull comments and run NLP on real viewer opinions
- **Community management** — track feedback and engagement across your channel
- **AI agents** — give your LLM real-time YouTube context via FetchLayer's [MCP server](https://fetchlayer.dev/mcp)

---

## Using with AI agents and LLMs

Copy this into your agent's instructions or a coding assistant:

```ts
// npm i @fetchlayer/youtube   ·   export FETCHLAYER_API_KEY=...   (free key: https://fetchlayer.dev/signin)
import { FetchLayerYoutube } from "@fetchlayer/youtube";
const youtube = new FetchLayerYoutube({ apiKey: process.env.FETCHLAYER_API_KEY! });
const { comments } = await youtube.getComments({ videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", sort: "top" });
for (const c of comments ?? []) console.log(`${c.username}: ${c.comment} (${c.likes} likes)`);
```

Field names follow the [FetchLayer YouTube API reference](https://fetchlayer.dev/documentation/youtube). Paging: pass a response's `nextCursor` back as `cursor` with the same other parameters. Prefer no code? Connect FetchLayer's [MCP server](https://fetchlayer.dev/mcp) to Claude, Cursor or any MCP client and ask in plain English.

---

## Related SDKs

All official [FetchLayer](https://fetchlayer.dev/) SDKs live in the [fetchlayer-dev](https://github.com/fetchlayer-dev) organization:

- [@fetchlayer/sdk](https://github.com/fetchlayer-dev/fetchlayer-js) — every platform in one typed JavaScript & TypeScript client (`npm i @fetchlayer/sdk`)
- [fetchlayer-python](https://github.com/fetchlayer-dev/fetchlayer-python) — the Python SDK, every platform, sync and async (`pip install fetchlayer`)
- [fetchlayer-go](https://github.com/fetchlayer-dev/fetchlayer-go) — the Go SDK, every platform (`go get github.com/fetchlayer-dev/fetchlayer-go`)
- [fetchlayer-rust](https://github.com/fetchlayer-dev/fetchlayer-rust) — the Rust SDK, every platform, async and blocking (`cargo add fetchlayer`)
- [@fetchlayer/tiktok](https://github.com/fetchlayer-dev/tiktok-scraper-js) — TikTok videos, profiles, comments and transcripts with exact counts (`npm i @fetchlayer/tiktok`)
- [@fetchlayer/reddit](https://github.com/fetchlayer-dev/reddit-scraper-js) — Reddit (`npm i @fetchlayer/reddit`)
- [@fetchlayer/twitter](https://github.com/fetchlayer-dev/twitter-scraper-js) — Twitter/X (`npm i @fetchlayer/twitter`)
- [@fetchlayer/appstore](https://github.com/fetchlayer-dev/appstore-scraper-js) — App Store reviews (`npm i @fetchlayer/appstore`)

---

## Links

| | |
| --- | --- |
| **Get API key** | [fetchlayer.dev/signin](https://fetchlayer.dev/signin) |
| **Product page** | [fetchlayer.dev/youtube-comments-api](https://fetchlayer.dev/youtube-comments-api) |
| **Homepage** | [fetchlayer.dev](https://fetchlayer.dev) |
| **npm** | [@fetchlayer/youtube](https://www.npmjs.com/package/@fetchlayer/youtube) |
| **Issues** | [GitHub Issues](https://github.com/fetchlayer-dev/youtube-scraper-js/issues) |

---

## License

MIT — see [LICENSE](LICENSE).
