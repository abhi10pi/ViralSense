"use client";

import { useEffect, useState } from "react";
import { BackButton } from "@/components/BackButton";

export default function LinkedInPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('30d');

  useEffect(() => {
    fetch(`/api/platform/linkedin?range=${timeRange}`)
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
            <div className="text-5xl">💼</div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900">LinkedIn Trends</h1>
              <p className="text-gray-600">Professional insights and job market</p>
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
            <div className="text-sm text-gray-600 mb-1">Trending Topics</div>
            <div className="text-3xl font-bold text-gray-900">{data?.stats?.trendingTopics || 0}</div>
          </div>
          <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
            <div className="text-sm text-gray-600 mb-1">Job Postings</div>
            <div className="text-3xl font-bold text-gray-900">{data?.stats?.jobPostings || 0}</div>
          </div>
          <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
            <div className="text-sm text-gray-600 mb-1">Top Skill</div>
            <div className="text-3xl font-bold text-gray-900">{data?.stats?.topSkill || "N/A"}</div>
          </div>
          <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
            <div className="text-sm text-gray-600 mb-1">Growth</div>
            <div className="text-3xl font-bold text-green-600">↑ {data?.stats?.growth || 0}%</div>
          </div>
        </div>

        <div className="bg-white border-2 border-gray-200 rounded-xl p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Trending Topics</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {data?.topics?.map((topic: any, idx: number) => (
              <div key={idx} className="border border-gray-200 rounded-lg p-6 hover:border-indigo-500 transition">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{topic.title}</h3>
                <p className="text-sm text-gray-600 mb-3">{topic.description}</p>
                <div className="flex gap-2">
                  {topic.hashtags.map((tag: string) => (
                    <span key={tag} className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded">#{tag}</span>
                  ))}
                </div>
              </div>
            )) || <p className="text-gray-500 col-span-2 text-center py-8">No data available</p>}
          </div>
        </div>

        <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Top Skills in Demand</h2>
          <div className="space-y-3">
            {data?.skills?.map((skill: any, idx: number) => (
              <div key={idx} className="flex items-center justify-between">
                <span className="font-medium text-gray-900">{skill.name}</span>
                <div className="flex items-center gap-4">
                  <div className="w-48 bg-gray-200 rounded-full h-3">
                    <div className="bg-indigo-600 h-3 rounded-full" style={{width: `${skill.demand}%`}}></div>
                  </div>
                  <span className="text-sm text-gray-600 w-20">{skill.jobs} jobs</span>
                </div>
              </div>
            )) || <p className="text-gray-500 text-center py-8">No data available</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
