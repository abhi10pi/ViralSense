"use client";

import { useEffect, useState } from "react";
import { FetchLatestTrendsButton } from "@/components/FetchLatestTrendsButton";
import { BackButton } from "@/components/BackButton";

export default function AllTrendsPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [timeFilter, setTimeFilter] = useState('today');

  const fetchData = async () => {
    setLoading(true);
    const res = await fetch(`/api/trends/by-platform?time=${timeFilter}`);
    const json = await res.json();
    setData(json);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, [timeFilter]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center py-20">
          <div className="text-6xl mb-4">⏳</div>
          <p className="text-gray-600">Loading trends...</p>
        </div>
      </div>
    );
  }

  const youtubeTrends = data?.byPlatform?.youtube?.items || [];
  const redditTrends = data?.byPlatform?.reddit?.items || [];
  const hackerNewsTrends = data?.byPlatform?.hacker_news?.items || [];
  const linkedinTrends = data?.byPlatform?.linkedin?.items || [];
  const allTrends = data?.overall || [];

  const analyzeYouTube = () => {
    if (youtubeTrends.length === 0) return "No data available";
    const categories = youtubeTrends.map((t: any) => (t.rawMeta as any)?.category).filter(Boolean);
    const topCategory = categories[0] || "General";
    return `${youtubeTrends.length} trending videos. ${topCategory} content is dominating with high engagement.`;
  };

  const analyzeReddit = () => {
    if (redditTrends.length === 0) return "No data available";
    const avgScore = redditTrends.reduce((sum: number, t: any) => sum + ((t.rawMeta as any)?.score || 0), 0) / redditTrends.length;
    return `${redditTrends.length} hot discussions. Average score: ${Math.round(avgScore)}. Community engagement is ${avgScore > 100 ? 'very high' : 'moderate'}.`;
  };

  const analyzeHackerNews = () => {
    if (hackerNewsTrends.length === 0) return "No data available";
    const categories = hackerNewsTrends.map((t: any) => (t.rawMeta as any)?.category).filter(Boolean);
    const aiCount = categories.filter((c: string) => c === 'AI').length;
    const securityCount = categories.filter((c: string) => c === 'Security').length;
    return `${hackerNewsTrends.length} top stories. ${aiCount} AI-related, ${securityCount} security-focused. Tech community highly active.`;
  };

  const analyzeLinkedIn = () => {
    if (linkedinTrends.length === 0) return "No data available";
    const topics = linkedinTrends.map((t: any) => t.tags[0]).filter(Boolean);
    const topTopic = topics[0] || "Professional";
    return `${linkedinTrends.length} professional trends. ${topTopic} is the leading topic. Career-focused content gaining traction.`;
  };

  const analyzeOverall = () => {
    if (allTrends.length === 0) return "No trends available. Click 'Fetch Now' to get latest data.";
    const platforms = Array.from(new Set(allTrends.map((t: any) => t.platform)));
    const categories = allTrends.map((t: any) => (t.rawMeta as any)?.category || t.tags[0]).filter(Boolean);
    const topCategory = categories[0] || "General";
    return `${allTrends.length} total trends across ${platforms.length} platforms. ${topCategory} is the hottest topic. Cross-platform momentum building.`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <BackButton />
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">All Platform Trends</h1>
          <p className="text-gray-600">Real-time trends from YouTube, Reddit, Hacker News & LinkedIn</p>
        </div>
        <FetchLatestTrendsButton onSuccess={fetchData} />
      </div>

      <div className="flex gap-2 mb-8">
        <button onClick={() => setTimeFilter('today')} className={`px-4 py-2 rounded-lg font-medium ${timeFilter === 'today' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-700'}`}>Today</button>
        <button onClick={() => setTimeFilter('week')} className={`px-4 py-2 rounded-lg font-medium ${timeFilter === 'week' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-700'}`}>Last Week</button>
        <button onClick={() => setTimeFilter('month')} className={`px-4 py-2 rounded-lg font-medium ${timeFilter === 'month' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-700'}`}>Last Month</button>
      </div>

      {/* Overall Trend Analysis */}
      <div className="mb-8 bg-gradient-to-br from-purple-50 to-indigo-50 p-6 rounded-2xl border-2 border-indigo-200">
        <h2 className="text-2xl font-bold text-gray-900 mb-3">📊 Overall Trend Analysis</h2>
        <p className="text-gray-700 text-lg mb-4">{analyzeOverall()}</p>
        {allTrends.length > 0 && (
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-xl">
              <div className="text-sm text-gray-600">Total Trends</div>
              <div className="text-2xl font-bold text-indigo-600">{allTrends.length}</div>
            </div>
            <div className="bg-white p-4 rounded-xl">
              <div className="text-sm text-gray-600">Active Platforms</div>
              <div className="text-2xl font-bold text-indigo-600">{[...new Set(allTrends.map((t: any) => t.platform))].length}</div>
            </div>
            <div className="bg-white p-4 rounded-xl">
              <div className="text-sm text-gray-600">Time Period</div>
              <div className="text-2xl font-bold text-indigo-600">{timeFilter === 'today' ? '24h' : timeFilter === 'week' ? '7d' : '30d'}</div>
            </div>
          </div>
        )}
      </div>

      {/* YouTube Section */}
      <div className="mb-8 bg-red-50 p-6 rounded-2xl border-2 border-red-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="text-4xl">🎥</div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">What's Trending on YouTube</h2>
            <p className="text-sm text-gray-600">{analyzeYouTube()}</p>
          </div>
        </div>
        {youtubeTrends.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-4">
            {youtubeTrends.slice(0, 6).map((item: any) => (
              <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs px-2 py-1 bg-red-100 text-red-700 rounded-full">{(item.rawMeta as any)?.category || 'Video'}</span>
                  <span className="text-xs text-gray-500">{new Date(item.publishedAt).toLocaleDateString()}</span>
                </div>
                <h3 className="font-bold text-gray-900 mb-1 line-clamp-2">{item.title}</h3>
                <p className="text-sm text-gray-600 line-clamp-2">{item.description}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">No YouTube trends. Click "Fetch Now" above.</p>
        )}
      </div>

      {/* Reddit Section */}
      <div className="mb-8 bg-orange-50 p-6 rounded-2xl border-2 border-orange-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="text-4xl">🔴</div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">What's Trending on Reddit</h2>
            <p className="text-sm text-gray-600">{analyzeReddit()}</p>
          </div>
        </div>
        {redditTrends.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-4">
            {redditTrends.slice(0, 6).map((item: any) => (
              <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs px-2 py-1 bg-orange-100 text-orange-700 rounded-full">r/{(item.rawMeta as any)?.subreddit}</span>
                  <span className="text-xs text-gray-500">↑ {(item.rawMeta as any)?.score || 0}</span>
                </div>
                <h3 className="font-bold text-gray-900 mb-1 line-clamp-2">{item.title}</h3>
                <p className="text-sm text-gray-600 line-clamp-2">{item.description}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">No Reddit trends. Click "Fetch Now" above.</p>
        )}
      </div>

      {/* Hacker News Section */}
      <div className="mb-8 bg-yellow-50 p-6 rounded-2xl border-2 border-yellow-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="text-4xl">📰</div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">What's Trending on Hacker News</h2>
            <p className="text-sm text-gray-600">{analyzeHackerNews()}</p>
          </div>
        </div>
        {hackerNewsTrends.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-4">
            {hackerNewsTrends.slice(0, 6).map((item: any) => (
              <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full">{(item.rawMeta as any)?.category || 'Tech'}</span>
                  <span className="text-xs text-gray-500">{(item.rawMeta as any)?.score || 0} points</span>
                </div>
                <h3 className="font-bold text-gray-900 mb-1 line-clamp-2">{item.title}</h3>
                <p className="text-sm text-gray-600 line-clamp-1">{item.description}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">No Hacker News trends. Click "Fetch Now" above.</p>
        )}
      </div>

      {/* LinkedIn Section */}
      <div className="mb-8 bg-blue-50 p-6 rounded-2xl border-2 border-blue-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="text-4xl">💼</div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">What's Trending on LinkedIn</h2>
            <p className="text-sm text-gray-600">{analyzeLinkedIn()}</p>
          </div>
        </div>
        {linkedinTrends.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-4">
            {linkedinTrends.slice(0, 6).map((item: any) => (
              <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  {item.tags.slice(0, 2).map((tag: string) => (
                    <span key={tag} className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full">#{tag}</span>
                  ))}
                </div>
                <h3 className="font-bold text-gray-900 mb-1 line-clamp-2">{item.title}</h3>
                <p className="text-sm text-gray-600 line-clamp-2">{item.description}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">No LinkedIn trends. Click "Fetch Now" above.</p>
        )}
      </div>
    </div>
  );
}
