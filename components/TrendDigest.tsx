"use client";

interface TrendDigestProps {
  trends: Array<{
    id: string;
    label: string;
    viralScore: number;
    peakWindow: string;
    actionAdvice: string;
  }>;
}

export function TrendDigest({ trends }: TrendDigestProps) {
  const topTrends = trends.slice(0, 3);

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-2xl border border-indigo-100 mb-8">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-2xl">📊</span>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Today's Trend Digest</h2>
          <p className="text-sm text-gray-600">Top 3 rising tech trends you should know about</p>
        </div>
      </div>

      <div className="space-y-4">
        {topTrends.map((trend, idx) => (
          <div key={trend.id} className="bg-white p-4 rounded-xl shadow-sm">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-3">
                <span className="bg-indigo-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold">
                  {idx + 1}
                </span>
                <h3 className="font-semibold text-gray-900">{trend.label}</h3>
              </div>
              <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-sm font-medium">
                🔥 {trend.viralScore}%
              </span>
            </div>
            
            <div className="ml-9 space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-gray-500">⏰ Peak Window:</span>
                <span className="font-medium text-gray-700">{trend.peakWindow}</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-gray-500">💡 Action:</span>
                <span className="text-gray-700">{trend.actionAdvice}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 text-center">
        <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 transition">
          View All Trends →
        </button>
      </div>
    </div>
  );
}