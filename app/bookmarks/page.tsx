"use client";

import { useState } from "react";
import { BackButton } from "@/components/BackButton";

export default function BookmarksPage() {
  const [bookmarks] = useState([
    { id: 1, type: "trend", title: "Next.js 15 Growth Analysis", date: "2025-01-15", category: "Search Trends" },
    { id: 2, type: "comparison", title: "Next.js vs React Native", date: "2025-01-14", category: "Comparison" },
    { id: 3, type: "report", title: "AI Agents Market Report", date: "2025-01-13", category: "AI Insights" },
    { id: 4, type: "trend", title: "Serverless Edge Functions", date: "2025-01-12", category: "Open Source" },
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <BackButton />
        
        <h1 className="text-4xl font-bold text-white mb-8">Saved Trends & Reports</h1>

        {bookmarks.length === 0 ? (
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-12 border border-purple-400/30 text-center">
            <div className="text-6xl mb-4">📌</div>
            <h2 className="text-2xl font-bold text-white mb-2">No bookmarks yet</h2>
            <p className="text-purple-200">Save trends and reports to access them later</p>
          </div>
        ) : (
          <div className="space-y-4">
            {bookmarks.map((bookmark) => (
              <div key={bookmark.id} className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-purple-400/30 hover:border-purple-400 transition group">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">
                        {bookmark.type === "trend" ? "📈" : bookmark.type === "comparison" ? "📊" : "🧠"}
                      </span>
                      <h3 className="text-xl font-bold text-white">{bookmark.title}</h3>
                    </div>
                    <div className="flex gap-4 text-sm">
                      <span className="text-purple-300">{bookmark.category}</span>
                      <span className="text-purple-300">•</span>
                      <span className="text-purple-300">{bookmark.date}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="bg-purple-500/30 hover:bg-purple-500/50 text-white px-4 py-2 rounded-lg transition">
                      View
                    </button>
                    <button className="bg-red-500/30 hover:bg-red-500/50 text-white px-4 py-2 rounded-lg transition">
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-8 bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-purple-400/30">
          <h3 className="text-xl font-bold text-white mb-4">💡 Tip</h3>
          <p className="text-purple-200">
            Bookmark trends from the dashboard, save comparisons, and export AI reports to build your trend library.
          </p>
        </div>
      </div>
    </div>
  );
}
