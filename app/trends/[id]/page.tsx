import { GenerateCampaignButton } from "@/components/GenerateCampaignButton";
import { TrendInsights } from "@/components/TrendInsights";
import { TrendChart } from "@/components/TrendChart";
import { ExamplePosts } from "@/components/ExamplePosts";

interface Props {
  params: { id: string };
}

async function fetchTrend(id: string) {
  try {
    const { prisma } = await import("@/lib/prisma");
    
    const trend = await prisma.trendCluster.findUnique({
      where: { id },
      include: {
        timeSeries: {
          orderBy: { date: "asc" },
        },
        contentItems: {
          include: { contentItem: true },
          take: 10,
        },
      },
    });

    return trend;
  } catch (error) {
    console.error('Fetch error:', error);
    return null;
  }
}

export default async function TrendDetailPage({ params }: Props) {
  const trend = await fetchTrend(params.id);

  if (!trend) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Trend Not Found</h1>
          <p className="mt-2 text-gray-600">The requested trend could not be found.</p>
        </div>
      </div>
    );
  }

  const viralScore = Math.round(trend.timeSeries[trend.timeSeries.length - 1]?.viralScore || 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <h1 className="text-4xl font-bold text-gray-900">
            {trend.label.charAt(0).toUpperCase() + trend.label.slice(1)}
          </h1>
          <div className={`px-4 py-2 rounded-full text-lg font-bold ${
            viralScore >= 80 ? 'bg-red-500 text-white' :
            viralScore >= 60 ? 'bg-orange-500 text-white' :
            viralScore >= 40 ? 'bg-yellow-500 text-white' :
            'bg-gray-500 text-white'
          }`}>
            {viralScore >= 80 ? '🚀 Viral' :
             viralScore >= 60 ? '🔥 Hot' :
             viralScore >= 40 ? '📈 Rising' :
             '📊 Steady'} ({viralScore}/100)
          </div>
        </div>
        
        <div className="flex flex-wrap gap-6 text-gray-600">
          <span className="flex items-center gap-2">
            📱 <strong>{trend.primaryPlatforms.join(", ")}</strong>
          </span>
          <span className="flex items-center gap-2">
            📍 <strong>{trend.regions.join(", ")}</strong>
          </span>
          <span className="flex items-center gap-2">
            📊 <strong>{trend.contentItems.length} posts</strong>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* AI Insights */}
          <TrendInsights trend={trend} />
          
          {/* Trend Chart */}
          <TrendChart timeSeries={trend.timeSeries} viralScore={viralScore} />
          
          {/* Example Posts */}
          <ExamplePosts contentItems={trend.contentItems} />
        </div>

        <div className="space-y-6">
          {/* Keywords */}
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-lg font-semibold mb-4">🏷️ Trending Keywords</h2>
            <div className="flex flex-wrap gap-2">
              {trend.keywords.map((keyword: string, idx: number) => (
                <span
                  key={idx}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-2 rounded-full text-sm font-medium"
                >
                  #{keyword}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-lg font-semibold mb-4">📈 Quick Stats</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Viral Score</span>
                <span className="font-bold">{viralScore}/100</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Growth Rate</span>
                <span className="font-bold text-green-600">
                  +{viralScore >= 60 ? '45%' : viralScore >= 40 ? '12%' : '5%'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Peak Window</span>
                <span className="font-bold">
                  {viralScore >= 60 ? '2-3 days' : '5-7 days'}
                </span>
              </div>
            </div>
          </div>

          {/* Generate Campaign */}
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-xl border border-indigo-200">
            <h2 className="text-lg font-semibold mb-4 text-indigo-900">🎯 Create Campaign</h2>
            <p className="text-sm text-indigo-700 mb-4">
              Generate AI-powered campaign ideas tailored to this trend
            </p>
            <GenerateCampaignButton clusterId={trend.id} />
          </div>
        </div>
      </div>
    </div>
  );
}