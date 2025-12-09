import { config } from "dotenv";
config();

import { prisma } from "@/lib/prisma";
import { getEmbedding } from "@/lib/mlClient";

const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY;
const YOUTUBE_BASE_URL = "https://www.googleapis.com/youtube/v3";

interface YouTubeVideo {
  id: string;
  snippet: {
    title: string;
    description: string;
    tags?: string[];
    publishedAt: string;
    thumbnails: {
      default: { url: string };
    };
  };
  statistics: {
    viewCount: string;
    likeCount: string;
  };
}

export async function ingestYouTubeTrending(region = "US", maxResults = 50) {
  console.log("YouTube API Key:", YOUTUBE_API_KEY ? "Found" : "Not found");
  console.log("All env vars:", Object.keys(process.env).filter(k => k.includes('YOUTUBE')));
  
  if (!YOUTUBE_API_KEY) {
    throw new Error("YouTube API key not configured");
  }

  try {
    const response = await fetch(
      `${YOUTUBE_BASE_URL}/videos?part=snippet,statistics&chart=mostPopular&regionCode=${region}&maxResults=${maxResults}&key=${YOUTUBE_API_KEY}`
    );

    if (!response.ok) {
      throw new Error(`YouTube API error: ${response.statusText}`);
    }

    const data = await response.json();
    const videos: YouTubeVideo[] = data.items || [];

    console.log(`Fetched ${videos.length} trending videos from YouTube`);

    for (const video of videos) {
      try {
        // Check if already exists
        const existing = await prisma.contentItem.findUnique({
          where: {
            platform_externalId: {
              platform: "youtube",
              externalId: video.id,
            },
          },
        });

        if (existing) continue;

        // Create content item
        const contentItem = await prisma.contentItem.create({
          data: {
            platform: "youtube",
            externalId: video.id,
            title: video.snippet.title,
            description: video.snippet.description,
            thumbnailUrl: video.snippet.thumbnails.default.url,
            tags: video.snippet.tags || [],
            language: "en", // TODO: detect language
            region,
            publishedAt: new Date(video.snippet.publishedAt),
            rawMeta: {
              viewCount: video.statistics.viewCount,
              likeCount: video.statistics.likeCount,
            },
          },
        });

        // Generate embeddings
        const embedding = await getEmbedding(
          `${video.snippet.title} ${video.snippet.description}`,
          video.snippet.thumbnails.default.url
        );

        await prisma.contentEmbedding.create({
          data: {
            contentItemId: contentItem.id,
            textEmbedding: embedding.embedding,
            combinedEmbedding: embedding.embedding,
          },
        });

        console.log(`Processed: ${video.snippet.title}`);
      } catch (error) {
        console.error(`Error processing video ${video.id}:`, error);
      }
    }

    return videos.length;
  } catch (error) {
    console.error("YouTube ingestion error:", error);
    throw error;
  }
}