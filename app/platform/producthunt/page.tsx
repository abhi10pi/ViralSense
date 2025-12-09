"use client";

import { useEffect, useState } from "react";
import { BackButton } from "@/components/BackButton";

export default function ProductHuntPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('30d');

  useEffect(() => {
    fetch(`/api/platform/producthunt?range=${timeRange}`)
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
            <div className="text-5xl">🚀</div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900">Product Hunt</h1>
              <p className="text-gray-600">New product launches</p>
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
            <div className="text-sm text-gray-600 mb-1">New Products</div>
            <div className="text-3xl font-bold text-gray-900">{data?.stats?.newProducts || 0}</div>
          </div>
          <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
            <div className="text-sm text-gray-600 mb-1">Avg Upvotes</div>
            <div className="text-3xl font-bold text-gray-900">{data?.stats?.avgUpvotes || 0}</div>
          </div>
          <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
            <div className="text-sm text-gray-600 mb-1">Top Category</div>
            <div className="text-3xl font-bold text-gray-900">{data?.stats?.topCategory || "N/A"}</div>
          </div>
          <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
            <div className="text-sm text-gray-600 mb-1">Growth</div>
            <div className="text-3xl font-bold text-green-600">↑ {data?.stats?.growth || 0}%</div>
          </div>
        </div>

        <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Top Products</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {data?.products?.map((product: any, idx: number) => (
              <div key={idx} className="border border-gray-200 rounded-lg p-6 hover:border-indigo-500 transition">
                <div className="text-4xl mb-3">{product.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">{product.category}</span>
                  <span className="text-sm text-gray-600">▲ {product.upvotes}</span>
                </div>
              </div>
            )) || <p className="text-gray-500 col-span-3 text-center py-8">No data available</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
