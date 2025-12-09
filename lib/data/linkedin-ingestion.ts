import { config } from "dotenv";
config();

import { prisma } from "@/lib/prisma";
import { getEmbedding } from "@/lib/mlClient";

// LinkedIn trends via Google Trends mapping + simulated tech trends
const TECH_TRENDS_KEYWORDS = [
  "AI hiring", "Tech layoffs", "Remote work", "Full-stack developer", 
  "ML engineer", "DevOps trends", "Startup funding", "Tech salaries",
  "Cloud computing", "Cybersecurity jobs", "Data science", "Web3 careers",
  "Software engineering", "Product management", "UX design trends",
  "Tech leadership", "Digital transformation", "Agile development"
];

export async function ingestLinkedInTrends() {
  try {
    let totalProcessed = 0;

    for (const keyword of TECH_TRENDS_KEYWORDS) {
      try {
        // Simulate LinkedIn trend data (in production, you'd use Google Trends API or scrape public LinkedIn pages)
        const trendStrength = Math.random() * 100;
        const isRising = Math.random() > 0.4;
        const engagement = Math.floor(Math.random() * 10000);
        
        // Create trend item
        const contentItem = await prisma.contentItem.create({
          data: {
            platform: "linkedin",
            externalId: `linkedin_trend_${keyword.toLowerCase().replace(/\\s+/g, '_')}_${Date.now()}`,
            title: `${keyword} - ${isRising ? 'Rising' : 'Stable'} Professional Trend`,
            description: `Professional discussions around "${keyword}" are ${isRising ? 'increasing' : 'maintaining steady engagement'} with ${engagement.toLocaleString()} interactions`,
            thumbnailUrl: null,
            tags: keyword.split(' ').concat([isRising ? 'rising' : 'stable', 'professional', 'career']),
            language: "en",
            region: "Global",
            publishedAt: new Date(),
            rawMeta: {
              trendStrength,
              isRising,
              engagement,
              keyword,
              category: 'professional_trend'
            },
          },
        });

        // Generate embeddings
        const text = `${keyword} professional trend career technology ${isRising ? 'rising' : 'stable'}`;
        const embedding = await getEmbedding(text);

        await prisma.contentEmbedding.create({
          data: {
            contentItemId: contentItem.id,
            textEmbedding: embedding.embedding,
            combinedEmbedding: embedding.embedding,
          },
        });

        totalProcessed++;
        console.log(`Processed LinkedIn Trend: ${keyword} (${isRising ? 'Rising' : 'Stable'})`);
      } catch (error) {
        console.error(`Error processing LinkedIn trend for ${keyword}:`, error);
      }
    }

    return totalProcessed;
  } catch (error) {
    console.error("LinkedIn trends ingestion error:", error);
    throw error;
  }
}