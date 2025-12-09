"use client";

import { useState } from "react";
import { BackButton } from "@/components/BackButton";

export default function ComparePage() {
  const [trend1, setTrend1] = useState("Next.js");
  const [trend2, setTrend2] = useState("React Native");

  const comparisonData = {
    "Next.js": { searches: "1.2M", growth: 245, jobs: 2340, stars: "120K", downloads: "8.5M" },
    "React Native": { searches: "980K", growth: 156, jobs: 1890, stars: "115K", downloads: "6.2M" },
    "Zustand": { searches: "420K", growth: 189, jobs: 890, stars: "38.5K", downloads: "1.8M" },
    "Redux": { searches: "1.5M", growth: 45, jobs: 3200, stars: "60K", downloads: "12M" },
  };

  const data1 = comparisonData[trend1 as keyof typeof comparisonData];
  const data2 = comparisonData[trend2 as keyof typeof comparisonData];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <BackButton />
        
        <h1 className="text-4xl font-bold text-white mb-8">Compare Trends</h1>

        {/* Trend Selectors */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-purple-400/30">
            <label className="text-white font-semibold mb-2 block">Trend 1</label>
            <select
              value={trend1}
              onChange={(e) => setTrend1(e.target.value)}
              className="w-full bg-white/10 border border-purple-400/50 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-purple-400"
            >
              {Object.keys(comparisonData).map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-purple-400/30">
            <label className="text-white font-semibold mb-2 block">Trend 2</label>
            <select
              value={trend2}
              onChange={(e) => setTrend2(e.target.value)}
              className="w-full bg-white/10 border border-purple-400/50 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-purple-400"
            >
              {Object.keys(comparisonData).map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        </div>

        {/* Comparison Results */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-lg rounded-2xl p-8 border border-purple-400/30">
            <h2 className="text-3xl font-bold text-white mb-6">{trend1}</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-purple-200">Searches</span>
                <span className="text-white font-bold text-xl">{data1?.searches}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-purple-200">Growth</span>
                <span className="text-green-400 font-bold text-xl">↑ {data1?.growth}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-purple-200">Job Postings</span>
                <span className="text-white font-bold text-xl">{data1?.jobs}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-purple-200">GitHub Stars</span>
                <span className="text-yellow-400 font-bold text-xl">⭐ {data1?.stars}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-purple-200">npm Downloads</span>
                <span className="text-white font-bold text-xl">{data1?.downloads}</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-lg rounded-2xl p-8 border border-blue-400/30">
            <h2 className="text-3xl font-bold text-white mb-6">{trend2}</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-purple-200">Searches</span>
                <span className="text-white font-bold text-xl">{data2?.searches}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-purple-200">Growth</span>
                <span className="text-green-400 font-bold text-xl">↑ {data2?.growth}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-purple-200">Job Postings</span>
                <span className="text-white font-bold text-xl">{data2?.jobs}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-purple-200">GitHub Stars</span>
                <span className="text-yellow-400 font-bold text-xl">⭐ {data2?.stars}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-purple-200">npm Downloads</span>
                <span className="text-white font-bold text-xl">{data2?.downloads}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Winner Analysis */}
        <div className="mt-8 bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-purple-400/30">
          <h3 className="text-2xl font-bold text-white mb-4">🏆 Analysis</h3>
          <p className="text-purple-100 text-lg">
            {data1.growth > data2.growth ? trend1 : trend2} is growing faster with {Math.max(data1.growth, data2.growth)}% growth rate.
            {parseInt(data1.jobs) > parseInt(data2.jobs) ? ` ${trend1}` : ` ${trend2}`} has more job opportunities.
          </p>
        </div>
      </div>
    </div>
  );
}
