"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface Props {
  onSuccess?: () => void;
}

export function FetchLatestTrendsButton({ onSuccess }: Props = {}) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const router = useRouter();

  const handleFetch = async () => {
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("/api/ingest", {
        method: "POST",
      });

      const data = await response.json();
      setResult(data);

      if (data.success) {
        setTimeout(() => {
          if (onSuccess) {
            onSuccess();
          } else {
            router.refresh();
          }
        }, 2000);
      }
    } catch (error) {
      setResult({ success: false, error: "Failed to fetch trends" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6 rounded-2xl text-white mb-8">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold mb-2">🔄 Fetch Latest Trends</h3>
          <p className="text-indigo-100 text-sm">
            Get the most recent trending content from all platforms
          </p>
        </div>
        <button
          onClick={handleFetch}
          disabled={loading}
          className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-bold hover:bg-indigo-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-indigo-600"></div>
              Fetching...
            </span>
          ) : (
            "Fetch Now"
          )}
        </button>
      </div>

      {result && (
        <div className="mt-4 bg-white/10 backdrop-blur-sm p-4 rounded-xl">
          {result.success ? (
            <div className="space-y-2">
              <p className="font-semibold">✅ {result.message}</p>
              <div className="grid grid-cols-5 gap-2 mt-3 text-sm">
                <div className="bg-white/20 p-2 rounded-lg text-center">
                  <div className="font-bold text-lg">{result.data.youtube}</div>
                  <div className="text-xs">YouTube</div>
                </div>
                <div className="bg-white/20 p-2 rounded-lg text-center">
                  <div className="font-bold text-lg">{result.data.hackerNews}</div>
                  <div className="text-xs">HN</div>
                </div>
                <div className="bg-white/20 p-2 rounded-lg text-center">
                  <div className="font-bold text-lg">{result.data.reddit}</div>
                  <div className="text-xs">Reddit</div>
                </div>
                <div className="bg-white/20 p-2 rounded-lg text-center">
                  <div className="font-bold text-lg">{result.data.linkedin}</div>
                  <div className="text-xs">LinkedIn</div>
                </div>
                <div className="bg-white/20 p-2 rounded-lg text-center">
                  <div className="font-bold text-lg">{result.data.clusters}</div>
                  <div className="text-xs">Clusters</div>
                </div>
              </div>
              <p className="text-xs mt-2 text-indigo-100">Page will refresh automatically...</p>
            </div>
          ) : (
            <p className="text-red-200">❌ {result.error}</p>
          )}
        </div>
      )}
    </div>
  );
}