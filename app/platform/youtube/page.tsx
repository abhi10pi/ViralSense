"use client";

import { useEffect, useState } from "react";
import { BackButton } from "@/components/BackButton";

export default function YouTubePage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('30d');

  useEffect(() => {
    fetch(`/api/platform/youtube?range=${timeRange}`)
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
            <div className="text-5xl">🎥</div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900">YouTube Trending</h1>
              <p className="text-gray-600">Viral videos and content</p>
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
            <div className="text-sm text-gray-600 mb-1">Trending Videos</div>
            <div className="text-3xl font-bold text-gray-900">{data?.stats?.trendingVideos || 0}</div>
          </div>
          <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
            <div className="text-sm text-gray-600 mb-1">Total Views</div>
            <div className="text-3xl font-bold text-gray-900">{data?.stats?.totalViews || "0"}</div>
          </div>
          <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
            <div className="text-sm text-gray-600 mb-1">Top Category</div>
            <div className="text-3xl font-bold text-gray-900">{data?.stats?.topCategory || "N/A"}</div>
          </div>
          <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
            <div className="text-sm text-gray-600 mb-1">Engagement</div>
            <div className="text-3xl font-bold text-green-600">↑ {data?.stats?.engagement || 0}%</div>
          </div>
        </div>

        <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Trending Videos</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {data?.videos?.map((video: any, idx: number) => (
              <div key={idx} className="border border-gray-200 rounded-lg overflow-hidden hover:border-indigo-500 transition">
                <div className="bg-gray-200 h-48 flex items-center justify-center text-6xl">
                  🎬
                </div>
                <div className="p-4">
                  <div className="text-xs text-indigo-600 font-medium mb-1">{video.category}</div>
                  <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">{video.title}</h3>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>{video.views} views</span>
                    <span>{video.likes} likes</span>
                    <span>{video.time}</span>
                  </div>
                </div>
              </div>
            )) || <p className="text-gray-500 col-span-2 text-center py-8">No data available</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
