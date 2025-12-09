import { config } from "dotenv";
config();

import { prisma } from "@/lib/prisma";
import { getEmbedding } from "@/lib/mlClient";

const PRODUCT_HUNT_TOKEN = process.env.PRODUCT_HUNT_API_TOKEN;

const GRAPHQL_QUERY = `
  query {
    posts(order: RANKING, postedAfter: "${new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split('T')[0]}") {
      edges {
        node {
          id
          name
          tagline
          description
          votesCount
          commentsCount
          thumbnail {
            url
          }
          topics {
            name
          }
          url
        }
      }
    }
  }
`;

export async function ingestProductHunt(limit = 30) {
  if (!PRODUCT_HUNT_TOKEN) {
    console.log("Product Hunt API token not configured, skipping Product Hunt ingestion");
    return 0;
  }

  try {
    const response = await fetch('https://api.producthunt.com/v2/api/graphql', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${PRODUCT_HUNT_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query: GRAPHQL_QUERY }),
    });

    if (!response.ok) {
      throw new Error(`Product Hunt API error: ${response.statusText}`);
    }

    const data = await response.json();
    const posts = data.data?.posts?.edges || [];

    console.log(`Fetched ${posts.length} Product Hunt posts`);

    let totalProcessed = 0;

    for (const edge of posts) {
      try {
        const post = edge.node;
        
        // Check if already exists
        const existing = await prisma.contentItem.findUnique({
          where: {
            platform_externalId: {
              platform: "product_hunt",
              externalId: post.id,
            },
          },
        });

        if (existing) continue;

        // Create content item
        const contentItem = await prisma.contentItem.create({
          data: {
            platform: "product_hunt",
            externalId: post.id,
            title: post.name,
            description: `${post.tagline} - ${post.description}`,
            thumbnailUrl: post.thumbnail?.url,
            tags: post.topics?.map((t: any) => t.name) || [],
            language: "en",
            region: "Global",
            publishedAt: new Date(),
            rawMeta: {
              votesCount: post.votesCount,
              commentsCount: post.commentsCount,
              url: post.url,
              tagline: post.tagline
            },
          },
        });

        // Generate embeddings
        const text = `${post.name} ${post.tagline} ${post.description}`;
        const embedding = await getEmbedding(text, post.thumbnail?.url);

        await prisma.contentEmbedding.create({
          data: {
            contentItemId: contentItem.id,
            textEmbedding: embedding.embedding,
            combinedEmbedding: embedding.embedding,
          },
        });

        totalProcessed++;
        console.log(`Processed Product Hunt: ${post.name}`);
      } catch (error) {
        console.error(`Error processing Product Hunt post ${edge.node.id}:`, error);
      }
    }

    return totalProcessed;
  } catch (error) {
    console.error("Product Hunt ingestion error:", error);
    throw error;
  }
}