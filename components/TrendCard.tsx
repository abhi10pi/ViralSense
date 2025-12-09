"use client";

import { useRouter } from "next/navigation";
import { LineChart, Line, ResponsiveContainer } from "recharts";

interface Trend {
  id: string;
  label: string;
  regions: string[];
  primaryPlatforms: string[];
  keywords: string[];
  contentCount: number;
  latestViralScore: number;
  latestPopularity: number;
}

function getViralScoreColor(score: number) {
  if (score >= 80) return "bg-red-500 text-white";
  if (score >= 60) return "bg-orange-500 text-white";
  if (score >= 40) return "bg-yellow-500 text-white";
  return "bg-gray-500 text-white";
}

function getViralScoreLabel(score: number) {
  if (score >= 80) return "🚀 Viral";
  if (score >= 60) return "🔥 Hot";
  if (score >= 40) return "📈 Rising";
  return "📊 Steady";
}



function getPlatformIcon(platform: string) {
  const icons: { [key: string]: string } = {
    youtube: '📺',
    reddit: '🔴', 
    product_hunt: '🚀',
    hacker_news: '📰',
    github: '⭐',
    linkedin: '💼',
    google_trends: '🔍'
  };
  return icons[platform] || '📱';
}

function getPlatformColor(platform: string) {
  const colors: { [key: string]: string } = {
    youtube: 'bg-red-100 text-red-700',
    reddit: 'bg-orange-100 text-orange-700',
    product_hunt: 'bg-purple-100 text-purple-700',
    hacker_news: 'bg-yellow-100 text-yellow-700',
    github: 'bg-gray-100 text-gray-700',
    linkedin: 'bg-blue-100 text-blue-700',
    google_trends: 'bg-green-100 text-green-700'
  };
  return colors[platform] || 'bg-gray-100 text-gray-700';
}

function generateMockTrendData(seed: string) {
  const seedNum = seed.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return Array.from({ length: 7 }, (_, i) => ({
    day: i + 1,
    value: ((seedNum + i * 17) % 100) + 20
  }));
}

export function TrendCard({ trend }: { trend: Trend }) {
  const router = useRouter();
  const trendData = generateMockTrendData(trend.id);
  const viralScore = Math.round(trend.latestViralScore);
  
  return (
    <div
      className="rounded-xl border bg-white p-6 shadow-sm cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-[1.02]"
      onClick={() => router.push(`/trends/${trend.id}`)}
    >
      {/* Header with Viral Score */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h2 className="font-bold text-lg text-gray-900 mb-1 line-clamp-2">
            {trend.label.charAt(0).toUpperCase() + trend.label.slice(1)}
          </h2>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>{trend.contentCount} posts</span>
            <span>•</span>
            <div className="flex gap-1">
              {trend.primaryPlatforms.slice(0, 4).map((platform, idx) => (
                <span key={idx} className={`px-2 py-1 rounded-full text-xs font-medium ${getPlatformColor(platform)}`}>
                  {getPlatformIcon(platform)} {platform}
                </span>
              ))}
              {trend.primaryPlatforms.length > 4 && (
                <span className="text-xs text-gray-400">+{trend.primaryPlatforms.length - 4} more</span>
              )}
            </div>
          </div>
        </div>
        <div className={`px-3 py-2 rounded-full text-sm font-bold ${getViralScoreColor(viralScore)}`}>
          {getViralScoreLabel(viralScore)}
        </div>
      </div>

      {/* Mini Trend Graph */}
      <div className="h-16 mb-4 bg-gray-50 rounded-lg p-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={trendData}>
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke={viralScore >= 60 ? "#ef4444" : "#6366f1"} 
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* AI Explanation Preview */}
      <div className="mb-4">
        <p className="text-sm text-gray-700 line-clamp-2">
          🤖 <span className="font-medium">AI Insight:</span> This trend is {viralScore >= 60 ? 'gaining massive momentum' : 'showing steady growth'} across {trend.primaryPlatforms.length} platform{trend.primaryPlatforms.length > 1 ? 's' : ''}. 
          {viralScore >= 80 ? 'Act fast - this could go viral!' : viralScore >= 60 ? 'Great opportunity for early adoption.' : 'Monitor for potential growth.'}
        </p>
      </div>

      {/* Keywords */}
      <div className="flex flex-wrap gap-1 mb-4">
        {trend.keywords.slice(0, 4).map((keyword, idx) => (
          <span
            key={idx}
            className="bg-blue-50 text-blue-700 px-2 py-1 rounded-full text-xs font-medium"
          >
            #{keyword}
          </span>
        ))}
      </div>

      {/* Action Button */}
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-500">
          📍 {trend.regions.join(", ")}
        </span>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition">
          Analyze Trend →
        </button>
      </div>
    </div>
  );
}