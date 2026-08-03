import { FetchLayerYoutube } from '../src';

const client = new FetchLayerYoutube({
  apiKey: process.env.FETCHLAYER_API_KEY ?? '',
});

const response = await client.getComments({
  videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  sort: 'top',
  depth: 1,
  pages: 2,
});

console.log(`Fetched ${response.fetchedCommentCount} of ${response.totalCommentCount} comments`);
console.log(JSON.stringify(response.comments, null, 2));
