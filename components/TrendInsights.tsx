"use client";

import { useState, useEffect } from "react";

interface TrendInsightsProps {
  trend: any;
}

export function TrendInsights({ trend }: TrendInsightsProps) {
  const [insights, setInsights] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    generateInsights();
  }, [trend]);

  const generateInsights = async () => {
    setLoading(true);
    try {
      // Simulate AI-generated insights
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const viralScore = Math.round(trend.timeSeries[trend.timeSeries.length - 1]?.viralScore || 0);
      
      setInsights({
        summary: `This trend represents ${trend.label} content that's gaining traction across ${trend.primaryPlatforms.join(" and ")}. With ${trend.contentItems.length} related posts, it shows ${viralScore >= 60 ? 'strong viral potential' : 'steady growth patterns'}.`,
        
        whyItMatters: viralScore >= 80 
          ? "This trend is exploding right now! Early adopters are seeing massive engagement. The momentum suggests it will dominate feeds in the next 48-72 hours."
          : viralScore >= 60 
          ? "This trend is heating up and shows strong growth indicators. It's at the perfect stage for brands to jump in before it becomes oversaturated."
          : "This trend is in its early growth phase. While not viral yet, it shows consistent engagement and could be a good long-term content strategy.",
        
        formatAndStyle: `Content in this trend typically features ${trend.keywords.slice(0, 3).join(", ")} themes. The dominant style is ${trend.primaryPlatforms.includes('youtube') ? 'video-first with engaging thumbnails' : 'text-based with strong visual elements'}. ${viralScore >= 60 ? 'Fast-paced, attention-grabbing content performs best.' : 'Authentic, relatable content resonates well.'}`,
        
        actionableInsights: [
          viralScore >= 80 ? "🚨 URGENT: Create content NOW - this trend is peaking" : "📅 Plan content for next 3-7 days",
          `🎯 Focus on ${trend.keywords[0]} and ${trend.keywords[1]} keywords`,
          `📱 Optimize for ${trend.primaryPlatforms[0]} first, then expand`,
          viralScore >= 60 ? "⚡ Use trending hashtags and post during peak hours" : "🔍 Monitor engagement and adjust strategy",
          "💡 Add your unique perspective to stand out from competitors"
        ]
      });
    } catch (error) {
      console.error("Error generating insights:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-2/3"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm space-y-6">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-2xl">🤖</span>
        <h2 className="text-xl font-bold text-gray-900">AI Trend Analysis</h2>
      </div>

      {/* Summary */}
      <div className="bg-blue-50 p-4 rounded-lg">
        <h3 className="font-semibold text-blue-900 mb-2">📊 What's Happening</h3>
        <p className="text-blue-800 text-sm leading-relaxed">{insights.summary}</p>
      </div>

      {/* Why It Matters */}
      <div className="bg-green-50 p-4 rounded-lg">
        <h3 className="font-semibold text-green-900 mb-2">🎯 Why This Matters</h3>
        <p className="text-green-800 text-sm leading-relaxed">{insights.whyItMatters}</p>
      </div>

      {/* Format & Style */}
      <div className="bg-purple-50 p-4 rounded-lg">
        <h3 className="font-semibold text-purple-900 mb-2">🎨 Content Style Guide</h3>
        <p className="text-purple-800 text-sm leading-relaxed">{insights.formatAndStyle}</p>
      </div>

      {/* Actionable Insights */}
      <div className="bg-orange-50 p-4 rounded-lg">
        <h3 className="font-semibold text-orange-900 mb-3">⚡ Action Plan</h3>
        <ul className="space-y-2">
          {insights.actionableInsights.map((insight: string, idx: number) => (
            <li key={idx} className="text-orange-800 text-sm flex items-start gap-2">
              <span className="text-orange-600 font-bold">{idx + 1}.</span>
              <span>{insight}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}