import { TrendCard } from "@/components/TrendCard";
import { FetchLatestTrendsButton } from "@/components/FetchLatestTrendsButton";
import { BackButton } from "@/components/BackButton";

async function fetchTrends(region?: string, platform?: string) {
  try {
    // Import prisma directly for server-side data fetching
    const { prisma } = await import("@/lib/prisma");
    
    const clusters = await prisma.trendCluster.findMany({
      take: 20,
      include: {
        timeSeries: {
          orderBy: { date: "desc" },
          take: 1,
        },
        _count: {
          select: { contentItems: true }
        }
      },
      orderBy: {
        timeSeries: {
          _count: "desc"
        }
      }
    });

    // Filter by region/platform if provided
    const filteredClusters = clusters.filter(cluster => {
      if (region && !cluster.regions.includes(region)) return false;
      if (platform && !cluster.primaryPlatforms.includes(platform)) return false;
      return true;
    });

    return filteredClusters.map((c) => ({
      id: c.id,
      label: c.label,
      regions: c.regions,
      primaryPlatforms: c.primaryPlatforms,
      keywords: c.keywords,
      contentCount: c._count.contentItems,
      latestViralScore: c.timeSeries[0]?.viralScore ?? 0,
      latestPopularity: c.timeSeries[0]?.popularityScore ?? 0,
    }));
  } catch (error) {
    console.error('Fetch error:', error);
    return [];
  }
}

export default async function TrendsPage() {
  const trends = await fetchTrends();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <BackButton />
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Emerging Trends</h1>
        <p className="mt-2 text-gray-600">
          Discover viral content patterns and emerging trends across platforms
        </p>
      </div>

      {/* Fetch Latest Trends Button */}
      <FetchLatestTrendsButton />

      {trends.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">No trends found. Start by ingesting some data!</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {trends.map((trend: any) => (
            <TrendCard key={trend.id} trend={trend} />
          ))}
        </div>
      )}
    </div>
  );
}