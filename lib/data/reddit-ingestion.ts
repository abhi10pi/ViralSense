import { config } from "dotenv";
config();

import { prisma } from "@/lib/prisma";
import { getEmbedding } from "@/lib/mlClient";

const REDDIT_CLIENT_ID = process.env.REDDIT_CLIENT_ID;
const REDDIT_CLIENT_SECRET = process.env.REDDIT_CLIENT_SECRET;

interface RedditPost {
  data: {
    id: string;
    title: string;
    selftext: string;
    url: string;
    thumbnail: string;
    subreddit: string;
    created_utc: number;
    score: number;
    num_comments: number;
    ups: number;
  };
}

async function getRedditAccessToken() {
  const auth = Buffer.from(`${REDDIT_CLIENT_ID}:${REDDIT_CLIENT_SECRET}`).toString('base64');
  
  const response = await fetch('https://www.reddit.com/api/v1/access_token', {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
      'User-Agent': 'ViralSense/1.0'
    },
    body: 'grant_type=client_credentials'
  });

  const data = await response.json();
  return data.access_token;
}

export async function ingestRedditTrending(subreddits = ['trending', 'popular', 'all'], limit = 25) {
  if (!REDDIT_CLIENT_ID || !REDDIT_CLIENT_SECRET) {
    console.log("Reddit API credentials not configured, skipping Reddit ingestion");
    return 0;
  }

  try {
    const accessToken = await getRedditAccessToken();
    let totalProcessed = 0;

    for (const subreddit of subreddits) {
      console.log(`Fetching from r/${subreddit}...`);
      
      const response = await fetch(
        `https://oauth.reddit.com/r/${subreddit}/hot?limit=${limit}`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'User-Agent': 'ViralSense/1.0'
          }
        }
      );

      if (!response.ok) {
        console.error(`Reddit API error for r/${subreddit}:`, response.statusText);
        continue;
      }

      const data = await response.json();
      const posts: RedditPost[] = data.data?.children || [];

      console.log(`Fetched ${posts.length} posts from r/${subreddit}`);

      for (const post of posts) {
        try {
          const postData = post.data;
          
          // Skip if already exists
          const existing = await prisma.contentItem.findUnique({
            where: {
              platform_externalId: {
                platform: "reddit",
                externalId: postData.id,
              },
            },
          });

          if (existing) continue;

          // Create content item
          const contentItem = await prisma.contentItem.create({
            data: {
              platform: "reddit",
              externalId: postData.id,
              title: postData.title,
              description: postData.selftext || "",
              thumbnailUrl: postData.thumbnail !== "self" ? postData.thumbnail : null,
              tags: [postData.subreddit],
              language: "en",
              region: "US", // Reddit is primarily US-based
              publishedAt: new Date(postData.created_utc * 1000),
              rawMeta: {
                score: postData.score,
                num_comments: postData.num_comments,
                ups: postData.ups,
                subreddit: postData.subreddit,
                url: postData.url
              },
            },
          });

          // Generate embeddings
          const text = `${postData.title} ${postData.selftext}`.trim();
          const embedding = await getEmbedding(text);

          await prisma.contentEmbedding.create({
            data: {
              contentItemId: contentItem.id,
              textEmbedding: embedding.embedding,
              combinedEmbedding: embedding.embedding,
            },
          });

          totalProcessed++;
          console.log(`Processed Reddit post: ${postData.title.substring(0, 50)}...`);
        } catch (error) {
          console.error(`Error processing Reddit post ${post.data.id}:`, error);
        }
      }
    }

    return totalProcessed;
  } catch (error) {
    console.error("Reddit ingestion error:", error);
    throw error;
  }
}