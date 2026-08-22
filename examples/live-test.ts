// Quick live test: youtube-scraper-js
// Usage: FETCHLAYER_API_KEY=ss-... bun examples/live-test.ts
import { FetchLayerYoutube } from '../src';

const youtube = new FetchLayerYoutube({
  apiKey: process.env.FETCHLAYER_API_KEY!,
});

// Test comments
const comments = await youtube.getComments({
  videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  sort: 'top',
  pages: 1,
});

console.log(`✅ ${comments.comments?.length ?? 0} comments (${comments.pagesFetched} pages)`);
if (comments.comments?.length) {
  const c = comments.comments[0];
  console.log(`   @${c.username}: "${c.comment?.slice(0, 60)}..." (${c.likes} likes)`);
}

// Test transcript
const transcript = await youtube.getTranscript({
  videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  language: 'en',
});

console.log(`✅ Transcript: ${transcript.segments?.length ?? 0} segments, ${(transcript.text?.length ?? 0)} chars`);
