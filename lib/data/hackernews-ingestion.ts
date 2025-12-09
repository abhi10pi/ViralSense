import { config } from "dotenv";
config();

import { prisma } from "@/lib/prisma";
import { getEmbedding } from "@/lib/mlClient";

interface HackerNewsItem {
  id: number;
  title: string;
  url?: string;
  score: number;
  by: string;
  time: number;
  descendants: number;
  type: string;
}

export async function ingestHackerNews(limit = 50) {
  try {
    // Get top stories
    const topStoriesResponse = await fetch('https://hacker-news.firebaseio.com/v0/topstories.json');
    const topStoryIds: number[] = await topStoriesResponse.json();

    console.log(`Fetching top ${limit} Hacker News stories`);

    let totalProcessed = 0;

    for (const storyId of topStoryIds.slice(0, limit)) {
      try {
        // Fetch individual story
        const storyResponse = await fetch(`https://hacker-news.firebaseio.com/v0/item/${storyId}.json`);
        const story: HackerNewsItem = await storyResponse.json();

        if (!story || story.type !== 'story' || !story.title) continue;

        // Check if already exists
        const existing = await prisma.contentItem.findUnique({
          where: {
            platform_externalId: {
              platform: "hacker_news",
              externalId: story.id.toString(),
            },
          },
        });

        if (existing) continue;

        // Create content item
        const contentItem = await prisma.contentItem.create({
          data: {
            platform: "hacker_news",
            externalId: story.id.toString(),
            title: story.title,
            description: story.url ? `Discussion: ${story.title}` : story.title,
            thumbnailUrl: null,
            tags: extractTags(story.title),
            language: "en",
            region: "Global",
            publishedAt: new Date(story.time * 1000),
            rawMeta: {
              score: story.score,
              author: story.by,
              commentsCount: story.descendants || 0,
              url: story.url,
              hnUrl: `https://news.ycombinator.com/item?id=${story.id}`
            },
          },
        });

        // Generate embeddings
        const embedding = await getEmbedding(story.title);

        await prisma.contentEmbedding.create({
          data: {
            contentItemId: contentItem.id,
            textEmbedding: embedding.embedding,
            combinedEmbedding: embedding.embedding,
          },
        });

        totalProcessed++;
        console.log(`Processed HN: ${story.title.substring(0, 50)}...`);
      } catch (error) {
        console.error(`Error processing HN story ${storyId}:`, error);
      }
    }

    return totalProcessed;
  } catch (error) {
    console.error("Hacker News ingestion error:", error);
    throw error;
  }
}

function extractTags(title: string): string[] {
  const techKeywords = [
    'AI', 'ML', 'JavaScript', 'Python', 'React', 'Node.js', 'Docker', 'Kubernetes',
    'AWS', 'Google', 'Microsoft', 'Apple', 'Tesla', 'OpenAI', 'GitHub', 'API',
    'Database', 'Security', 'Blockchain', 'Crypto', 'Startup', 'YC', 'Funding'
  ];
  
  return techKeywords.filter(keyword => 
    title.toLowerCase().includes(keyword.toLowerCase())
  ).slice(0, 5);
}