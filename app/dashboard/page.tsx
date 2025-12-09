"use client";

import { useEffect, useState } from "react";
import { BackButton } from "@/components/BackButton";
import Link from "next/link";

export default function DashboardPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [timeRange, setTimeRange] = useState('7d');

  const fetchData = async () => {
    setRefreshing(true);
    const res = await fetch(`/api/dashboard/trends?range=${timeRange}`);
    const json = await res.json();
    setData(json);
    setLoading(false);
    setRefreshing(false);
  };

  useEffect(() => {
    fetchData();
  }, [timeRange]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-bounce">⏳</div>
          <p className="text-gray-600 text-xl">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <BackButton />
        
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">Trend Dashboard</h1>
            <p className="text-gray-700 font-medium">Multi-source trend intelligence</p>
          </div>
          <div className="flex gap-3">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="border-2 border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-indigo-500"
            >
              <option value="1d">Last 24 hours</option>
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
            </select>
            <button
              onClick={fetchData}
              disabled={refreshing}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all disabled:opacity-50"
            >
              {refreshing ? '⟳ Refreshing...' : '🔄 Refresh'}
            </button>
          </div>
        </div>

        {/* Platform Sections */}
        <div className="space-y-6">
          {/* GitHub Trending */}
          <div className="bg-white rounded-2xl border-2 border-gray-200 p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="text-3xl">⭐</div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">GitHub Trending</h2>
                  <p className="text-gray-600 text-sm">Top repositories by stars</p>
                </div>
              </div>
              <Link href="/platform/github" className="text-indigo-600 hover:text-indigo-700 font-medium">
                View All →
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {data?.github?.map((repo: any, idx: number) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:border-indigo-500 hover:shadow-md transition-all">
                  <h3 className="font-bold text-gray-900 mb-1">{repo.name}</h3>
                  <p className="text-sm text-gray-600 mb-2 line-clamp-2">{repo.description}</p>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>⭐ {repo.stars}</span>
                    <span className="text-green-600">↑ {repo.growth}%</span>
                  </div>
                </div>
              )) || <p className="text-gray-500 col-span-3 text-center py-8">No data available</p>}
            </div>
          </div>

          {/* Hacker News */}
          <div className="bg-white rounded-2xl border-2 border-gray-200 p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="text-3xl">📰</div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Hacker News</h2>
                  <p className="text-gray-600 text-sm">Top stories and discussions</p>
                </div>
              </div>
              <Link href="/platform/hackernews" className="text-indigo-600 hover:text-indigo-700 font-medium">
                View All →
              </Link>
            </div>
            <div className="space-y-3">
              {data?.hackerNews?.map((story: any, idx: number) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:border-indigo-500 hover:shadow-md transition-all">
                  <h3 className="font-bold text-gray-900 mb-1">{story.title}</h3>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>{story.points} points</span>
                    <span>{story.comments} comments</span>
                    <span>{story.time}</span>
                  </div>
                </div>
              )) || <p className="text-gray-500 text-center py-8">No data available</p>}
            </div>
          </div>

          {/* Reddit Trends */}
          <div className="bg-white rounded-2xl border-2 border-gray-200 p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="text-3xl">🔴</div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Reddit Trending</h2>
                  <p className="text-gray-600 text-sm">Hot discussions</p>
                </div>
              </div>
              <Link href="/platform/reddit" className="text-indigo-600 hover:text-indigo-700 font-medium">
                View All →
              </Link>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {data?.reddit?.map((post: any, idx: number) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:border-indigo-500 transition">
                  <div className="text-xs text-gray-500 mb-1">r/{post.subreddit}</div>
                  <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">{post.title}</h3>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>↑ {post.upvotes}</span>
                    <span>{post.comments} comments</span>
                  </div>
                </div>
              )) || <p className="text-gray-500 col-span-2 text-center py-8">No data available</p>}
            </div>
          </div>

          {/* npm Packages */}
          <div className="bg-white rounded-2xl border-2 border-gray-200 p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="text-3xl">📦</div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">npm Trending</h2>
                  <p className="text-gray-600 text-sm">Popular packages</p>
                </div>
              </div>
              <Link href="/platform/npm" className="text-indigo-600 hover:text-indigo-700 font-medium">
                View All →
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {data?.npm?.map((pkg: any, idx: number) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:border-indigo-500 transition">
                  <h3 className="font-bold text-gray-900 mb-1">{pkg.name}</h3>
                  <p className="text-sm text-gray-600 mb-2 line-clamp-2">{pkg.description}</p>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>{pkg.downloads} downloads</span>
                    <span className="text-green-600">↑ {pkg.growth}%</span>
                  </div>
                </div>
              )) || <p className="text-gray-500 col-span-3 text-center py-8">No data available</p>}
            </div>
          </div>

          {/* LinkedIn */}
          <div className="bg-white rounded-2xl border-2 border-gray-200 p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="text-3xl">💼</div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">LinkedIn Trends</h2>
                  <p className="text-gray-600 text-sm">Professional insights</p>
                </div>
              </div>
              <Link href="/platform/linkedin" className="text-indigo-600 hover:text-indigo-700 font-medium">
                View All →
              </Link>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {data?.linkedin?.map((topic: any, idx: number) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:border-indigo-500 transition">
                  <h3 className="font-bold text-gray-900 mb-2">{topic.title}</h3>
                  <div className="flex gap-2">
                    {topic.hashtags?.slice(0, 2).map((tag: string) => (
                      <span key={tag} className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded">#{tag}</span>
                    ))}
                  </div>
                </div>
              )) || <p className="text-gray-500 col-span-2 text-center py-8">No data available</p>}
            </div>
          </div>

          {/* YouTube */}
          <div className="bg-white rounded-2xl border-2 border-gray-200 p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="text-3xl">🎥</div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">YouTube Trending</h2>
                  <p className="text-gray-600 text-sm">Viral videos</p>
                </div>
              </div>
              <Link href="/platform/youtube" className="text-indigo-600 hover:text-indigo-700 font-medium">
                View All →
              </Link>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {data?.youtube?.map((video: any, idx: number) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:border-indigo-500 transition">
                  <h3 className="font-bold text-gray-900 mb-1 line-clamp-1">{video.title}</h3>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>{video.views} views</span>
                    <span>{video.time}</span>
                  </div>
                </div>
              )) || <p className="text-gray-500 col-span-2 text-center py-8">No data available</p>}
            </div>
          </div>

          {/* Product Hunt */}
          <div className="bg-white rounded-2xl border-2 border-gray-200 p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="text-3xl">🚀</div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Product Hunt</h2>
                  <p className="text-gray-600 text-sm">New launches</p>
                </div>
              </div>
              <Link href="/platform/producthunt" className="text-indigo-600 hover:text-indigo-700 font-medium">
                View All →
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {data?.producthunt?.map((product: any, idx: number) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:border-indigo-500 transition">
                  <div className="text-2xl mb-2">{product.icon}</div>
                  <h3 className="font-bold text-gray-900 mb-1">{product.name}</h3>
                  <div className="text-xs text-gray-500">▲ {product.upvotes}</div>
                </div>
              )) || <p className="text-gray-500 col-span-3 text-center py-8">No data available</p>}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <Link href="/compare" className="bg-white border-2 border-gray-200 rounded-2xl p-6 hover:border-indigo-500 hover:shadow-xl hover:-translate-y-1 transition-all text-center group">
            <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">📊</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Compare Trends</h3>
            <p className="text-gray-600 text-sm">Side-by-side analysis</p>
          </Link>

          <Link href="/bookmarks" className="bg-white border-2 border-gray-200 rounded-2xl p-6 hover:border-indigo-500 hover:shadow-xl hover:-translate-y-1 transition-all text-center group">
            <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">💾</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Saved Trends</h3>
            <p className="text-gray-600 text-sm">Your bookmarks</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
