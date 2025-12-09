import { TrendCard } from "@/components/TrendCard";
import { BackButton } from "@/components/BackButton";

async function fetchTechTrends() {
  try {
    const { prisma } = await import("@/lib/prisma");
    
    const techPlatforms = ['product_hunt', 'hacker_news', 'github', 'linkedin'];
    
    const clusters = await prisma.trendCluster.findMany({
      where: {
        OR: techPlatforms.map(platform => ({
          primaryPlatforms: {
            array_contains: platform
          }
        }))
      },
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

    return clusters.map((c) => ({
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

export default async function TechTrendsPage() {
  const trends = await fetchTechTrends();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <BackButton />
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Tech Trends Hub</h1>
        <p className="text-xl text-gray-600 mb-6">
          Cross-platform technology trends from Product Hunt, Hacker News, GitHub, and LinkedIn
        </p>
        
        {/* Platform Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-purple-50 p-4 rounded-xl text-center">
            <div className="text-2xl mb-2">🚀</div>
            <div className="font-semibold text-purple-900">Product Hunt</div>
            <div className="text-sm text-purple-700">New Products</div>
          </div>
          <div className="bg-yellow-50 p-4 rounded-xl text-center">
            <div className="text-2xl mb-2">📰</div>
            <div className="font-semibold text-yellow-900">Hacker News</div>
            <div className="text-sm text-yellow-700">Dev Discussions</div>
          </div>
          <div className="bg-gray-50 p-4 rounded-xl text-center">
            <div className="text-2xl mb-2">⭐</div>
            <div className="font-semibold text-gray-900">GitHub</div>
            <div className="text-sm text-gray-700">Trending Repos</div>
          </div>
          <div className="bg-blue-50 p-4 rounded-xl text-center">
            <div className="text-2xl mb-2">💼</div>
            <div className="font-semibold text-blue-900">LinkedIn</div>
            <div className="text-sm text-blue-700">Professional Trends</div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto">
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium whitespace-nowrap">
          All Tech Trends
        </button>
        <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-medium whitespace-nowrap hover:bg-gray-200">
          AI & ML
        </button>
        <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-medium whitespace-nowrap hover:bg-gray-200">
          Developer Tools
        </button>
        <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-medium whitespace-nowrap hover:bg-gray-200">
          Startups
        </button>
        <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-medium whitespace-nowrap hover:bg-gray-200">
          Career Trends
        </button>
      </div>

      {trends.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔧</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No Tech Trends Yet</h3>
          <p className="text-gray-500 mb-6">Run the data ingestion to populate tech trends from all platforms</p>
          <div className="bg-blue-50 p-4 rounded-lg max-w-md mx-auto">
            <p className="text-blue-800 text-sm">
              💡 <strong>Tip:</strong> Make sure to add your Product Hunt API token and run: <code className="bg-blue-100 px-2 py-1 rounded">npm run ingest</code>
            </p>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {trends.map((trend: any) => (
            <TrendCard key={trend.id} trend={trend} />
          ))}
        </div>
      )}

      {/* Cross-Platform Insights */}
      {trends.length > 0 && (
        <div className="mt-12 bg-gradient-to-br from-indigo-50 to-purple-50 p-8 rounded-2xl">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">🔍 Cross-Platform Insights</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-4 rounded-xl">
              <h3 className="font-semibold text-gray-900 mb-2">🚀 Hottest Platform</h3>
              <p className="text-sm text-gray-600">
                Product Hunt is driving the most viral tech launches this week
              </p>
            </div>
            <div className="bg-white p-4 rounded-xl">
              <h3 className="font-semibold text-gray-900 mb-2">📈 Rising Topic</h3>
              <p className="text-sm text-gray-600">
                AI development tools are trending across all platforms
              </p>
            </div>
            <div className="bg-white p-4 rounded-xl">
              <h3 className="font-semibold text-gray-900 mb-2">💡 Opportunity</h3>
              <p className="text-sm text-gray-600">
                Developer productivity tools have high engagement potential
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
