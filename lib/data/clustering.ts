import { prisma } from "@/lib/prisma";
import { clusterEmbeddings } from "@/lib/mlClient";

export async function performClustering() {
  try {
    console.log("Starting clustering process...");

    // Get all embeddings from the last 7 days
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const embeddings = await prisma.contentEmbedding.findMany({
      where: {
        contentItem: {
          createdAt: {
            gte: sevenDaysAgo,
          },
        },
      },
      include: {
        contentItem: true,
      },
    });

    if (embeddings.length < 2) {
      console.log("Not enough embeddings for clustering");
      return;
    }

    console.log(`Clustering ${embeddings.length} embeddings...`);

    // Extract embedding vectors
    const vectors = embeddings.map(e => e.combinedEmbedding as number[]);
    
    // Perform clustering
    const clusterResult = await clusterEmbeddings(vectors);
    const labels = clusterResult.labels;

    // Group by cluster labels
    const clusters = new Map<number, typeof embeddings>();
    
    embeddings.forEach((embedding, idx) => {
      const label = labels[idx];
      if (label === -1) return; // Skip noise points
      
      if (!clusters.has(label)) {
        clusters.set(label, []);
      }
      clusters.get(label)!.push(embedding);
    });

    console.log(`Found ${clusters.size} clusters`);

    // Create trend clusters
    for (const [label, clusterEmbeddings] of clusters) {
      if (clusterEmbeddings.length < 2) continue; // Skip small clusters

      // Extract keywords from titles
      const titles = clusterEmbeddings.map(e => e.contentItem.title);
      const keywords = extractKeywords(titles);
      
      // Get platforms and regions
      const platforms = [...new Set(clusterEmbeddings.map(e => e.contentItem.platform))];
      const regions = [...new Set(clusterEmbeddings.map(e => e.contentItem.region).filter(Boolean))];

      // Create cluster label
      const clusterLabel = generateClusterLabel(keywords, platforms);

      // Check if similar cluster already exists
      const existingCluster = await prisma.trendCluster.findFirst({
        where: {
          label: clusterLabel,
        },
      });

      let clusterId: string;

      if (existingCluster) {
        clusterId = existingCluster.id;
      } else {
        const newCluster = await prisma.trendCluster.create({
          data: {
            label: clusterLabel,
            keywords,
            primaryPlatforms: platforms,
            regions,
            exampleContentIds: clusterEmbeddings.slice(0, 5).map(e => e.contentItem.id),
          },
        });
        clusterId = newCluster.id;
      }

      // Link content items to cluster
      for (const embedding of clusterEmbeddings) {
        await prisma.trendClusterItem.upsert({
          where: {
            clusterId_contentItemId: {
              clusterId,
              contentItemId: embedding.contentItem.id,
            },
          },
          update: {},
          create: {
            clusterId,
            contentItemId: embedding.contentItem.id,
          },
        });
      }

      // Calculate popularity score
      const popularityScore = calculatePopularityScore(clusterEmbeddings);
      
      // Create time series entry
      await prisma.clusterTimeSeries.upsert({
        where: {
          clusterId_date: {
            clusterId,
            date: new Date(new Date().toDateString()), // Today's date
          },
        },
        update: {
          popularityScore,
        },
        create: {
          clusterId,
          date: new Date(new Date().toDateString()),
          popularityScore,
          viralScore: Math.min(100, popularityScore * 10), // Simple viral score
        },
      });

      console.log(`Created/updated cluster: ${clusterLabel} (${clusterEmbeddings.length} items)`);
    }

    console.log("Clustering completed successfully");
  } catch (error) {
    console.error("Clustering error:", error);
    throw error;
  }
}

function extractKeywords(titles: string[]): string[] {
  // Simple keyword extraction - count word frequency
  const wordCount = new Map<string, number>();
  
  titles.forEach(title => {
    const words = title.toLowerCase()
      .replace(/[^\w\s]/g, '')
      .split(/\s+/)
      .filter(word => word.length > 3);
    
    words.forEach(word => {
      wordCount.set(word, (wordCount.get(word) || 0) + 1);
    });
  });

  // Return top 5 most frequent words
  return Array.from(wordCount.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([word]) => word);
}

function generateClusterLabel(keywords: string[], platforms: string[]): string {
  const topKeywords = keywords.slice(0, 2).join(" ");
  const platformStr = platforms.length === 1 ? platforms[0] : "multi-platform";
  return `${topKeywords} (${platformStr})`.toLowerCase();
}

function calculatePopularityScore(embeddings: any[]): number {
  // Simple popularity calculation based on view counts
  let totalViews = 0;
  let count = 0;

  embeddings.forEach(e => {
    const viewCount = e.contentItem.rawMeta?.viewCount;
    if (viewCount) {
      totalViews += parseInt(viewCount);
      count++;
    }
  });

  if (count === 0) return 1.0;
  
  const avgViews = totalViews / count;
  // Normalize to 0-10 scale (log scale)
  return Math.min(10, Math.log10(avgViews + 1));
}