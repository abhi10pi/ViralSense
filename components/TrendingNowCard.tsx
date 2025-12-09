"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

interface TrendingNowCardProps {
  trend: {
    id: string;
    label: string;
    viralScore: number;
    platforms: string[];
    category: string;
    growth: string;
    clarityScore: number;
  };
}

export function TrendingNowCard({ trend }: TrendingNowCardProps) {
  const router = useRouter();
  const [showSimpleExplanation, setShowSimpleExplanation] = useState(false);

  const getViralColor = (score: number) => {
    if (score >= 90) return "text-red-600 bg-red-50";
    if (score >= 70) return "text-orange-600 bg-orange-50";
    if (score >= 50) return "text-yellow-600 bg-yellow-50";
    return "text-gray-600 bg-gray-50";
  };

  const getClarityStars = (score: number) => {
    return "⭐".repeat(Math.min(5, Math.max(1, score)));
  };

  const generateSimpleExplanation = () => {
    const explanations = [
      `${trend.label} is a new technology trend that's getting popular because it helps people work faster and smarter.`,
      `People are excited about ${trend.label} because it's changing how we use technology in our daily lives.`,
      `${trend.label} is trending because new tools and products are being launched that make complex tasks much easier.`
    ];
    return explanations[trend.id.length % explanations.length];
  };

  return (
    <div 
      className="bg-white rounded-2xl p-6 shadow-sm border hover:shadow-lg transition-all duration-200 cursor-pointer"
      onClick={() => router.push(`/trends/${trend.id}`)}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h2 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
            {trend.label}
          </h2>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-sm text-gray-500">Category:</span>
            <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm font-medium">
              {trend.category}
            </span>
          </div>
        </div>
        
        <div className={`px-4 py-2 rounded-full font-bold text-lg ${getViralColor(trend.viralScore)}`}>
          🔥 {trend.viralScore}
        </div>
      </div>

      {/* Platform Heat Map */}
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-2">Platform Momentum</h3>
        <div className="space-y-1">
          {trend.platforms.map((platform, idx) => {
            const heat = (idx % 3) + 1;
            const growthOptions = ["+120%", "+180%", "+240%", "+310%"];
            const growth = growthOptions[idx % growthOptions.length];
            return (
              <div key={idx} className="flex items-center justify-between text-sm">
                <span className="capitalize font-medium">{platform}</span>
                <div className="flex items-center gap-2">
                  <span>{"🔥".repeat(heat)}</span>
                  <span className="text-green-600 font-medium">{growth}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Clarity Score */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-gray-600">Complexity:</span>
        <span className="text-sm">{getClarityStars(trend.clarityScore)} {trend.clarityScore === 1 ? "Very Easy" : trend.clarityScore === 2 ? "Easy" : trend.clarityScore === 3 ? "Medium" : trend.clarityScore === 4 ? "Technical" : "Expert"}</span>
      </div>

      {/* Simple Explanation Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          setShowSimpleExplanation(!showSimpleExplanation);
        }}
        className="w-full bg-blue-50 text-blue-700 py-2 px-4 rounded-lg text-sm font-medium hover:bg-blue-100 transition mb-3"
      >
        🔍 {showSimpleExplanation ? "Hide" : "Explain this trend in 10 seconds"}
      </button>

      {showSimpleExplanation && (
        <div className="bg-blue-50 p-3 rounded-lg mb-3">
          <p className="text-sm text-blue-800 leading-relaxed">
            {generateSimpleExplanation()}
          </p>
        </div>
      )}

      {/* Action Button */}
      <button className="w-full bg-indigo-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-indigo-700 transition">
        Analyze Full Trend →
      </button>
    </div>
  );
}