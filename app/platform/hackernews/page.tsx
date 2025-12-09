"use client";

import { useEffect, useState } from "react";
import { BackButton } from "@/components/BackButton";

export default function HackerNewsPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('30d');

  useEffect(() => {
    fetch(`/api/platform/hackernews?range=${timeRange}`)
      .then(res => res.json())
      .then(json => {
        setData(json);
        setLoading(false);
      });
  }, [timeRange]);

  if (loading) return <div className="min-h-screen bg-white flex items-center justify-center"><div className="text-6xl animate-bounce">⏳</div></div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <BackButton />
        
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <div className="text-5xl">📰</div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900">Hacker News</h1>
              <p className="text-gray-600">Top stories and discussions</p>
            </div>
          </div>
          <select value={timeRange} onChange={(e) => setTimeRange(e.target.value)} className="border-2 border-gray-300 rounded-lg px-4 py-2">
            <option value="1d">Today</option>
            <option value="7d">This Week</option>
            <option value="30d">This Month</option>
          </select>
        </div>

        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
            <div className="text-sm text-gray-600 mb-1">Total Stories</div>
            <div className="text-3xl font-bold text-gray-900">{data?.stats?.totalStories || 0}</div>
          </div>
          <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
            <div className="text-sm text-gray-600 mb-1">Avg Points</div>
            <div className="text-3xl font-bold text-gray-900">{data?.stats?.avgPoints || 0}</div>
          </div>
          <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
            <div className="text-sm text-gray-600 mb-1">Total Comments</div>
            <div className="text-3xl font-bold text-gray-900">{data?.stats?.totalComments || 0}</div>
          </div>
          <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
            <div className="text-sm text-gray-600 mb-1">Engagement</div>
            <div className="text-3xl font-bold text-green-600">↑ {data?.stats?.engagement || 0}%</div>
          </div>
        </div>

        <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Top Stories</h2>
          <div className="space-y-4">
            {data?.stories?.map((story: any, idx: number) => (
              <div key={idx} className="border border-gray-200 rounded-lg p-6 hover:border-indigo-500 transition">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{story.title}</h3>
                <div className="flex gap-6 text-sm text-gray-600">
                  <span>{story.points} points</span>
                  <span>{story.comments} comments</span>
                  <span>by {story.author}</span>
                  <span>{story.time}</span>
                </div>
              </div>
            )) || <p className="text-gray-500 text-center py-8">No data available</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
