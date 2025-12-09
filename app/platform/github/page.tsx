"use client";

import { useEffect, useState } from "react";
import { BackButton } from "@/components/BackButton";

export default function GitHubPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('30d');

  useEffect(() => {
    fetch(`/api/platform/github?range=${timeRange}`)
      .then(res => res.json())
      .then(json => {
        setData(json);
        setLoading(false);
      });
  }, [timeRange]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-6xl animate-bounce">⏳</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <BackButton />
        
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <div className="text-5xl">⭐</div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900">GitHub Trending</h1>
              <p className="text-gray-600">Top repositories and developers</p>
            </div>
          </div>
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="border-2 border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-indigo-500"
          >
            <option value="1d">Today</option>
            <option value="7d">This Week</option>
            <option value="30d">This Month</option>
          </select>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
            <div className="text-sm text-gray-600 mb-1">Total Repos</div>
            <div className="text-3xl font-bold text-gray-900">{data?.stats?.totalRepos || 0}</div>
          </div>
          <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
            <div className="text-sm text-gray-600 mb-1">Avg Stars</div>
            <div className="text-3xl font-bold text-gray-900">{data?.stats?.avgStars || 0}</div>
          </div>
          <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
            <div className="text-sm text-gray-600 mb-1">Top Language</div>
            <div className="text-3xl font-bold text-gray-900">{data?.stats?.topLanguage || "N/A"}</div>
          </div>
          <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
            <div className="text-sm text-gray-600 mb-1">Growth</div>
            <div className="text-3xl font-bold text-green-600">↑ {data?.stats?.growth || 0}%</div>
          </div>
        </div>

        {/* Trending Repos */}
        <div className="bg-white border-2 border-gray-200 rounded-xl p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Trending Repositories</h2>
          <div className="space-y-4">
            {data?.repos?.map((repo: any, idx: number) => (
              <div key={idx} className="border border-gray-200 rounded-lg p-6 hover:border-indigo-500 transition">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{repo.name}</h3>
                    <p className="text-gray-600">{repo.description}</p>
                  </div>
                  <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">
                    {repo.language}
                  </span>
                </div>
                <div className="flex gap-6 text-sm text-gray-600">
                  <span>⭐ {repo.stars} stars</span>
                  <span>🔀 {repo.forks} forks</span>
                  <span className="text-green-600">↑ {repo.growth}% growth</span>
                  <span>Updated {repo.updated}</span>
                </div>
              </div>
            )) || <p className="text-gray-500 text-center py-8">No data available</p>}
          </div>
        </div>

        {/* 30-Day Trend Chart */}
        <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">30-Day Trend Analysis</h2>
          <div className="h-64 flex items-end justify-between gap-2">
            {data?.chartData?.map((day: any, idx: number) => (
              <div key={idx} className="flex-1 flex flex-col items-center">
                <div 
                  className="w-full bg-indigo-500 rounded-t hover:bg-indigo-600 transition"
                  style={{ height: `${day.value}%` }}
                ></div>
                <div className="text-xs text-gray-500 mt-2">{day.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
