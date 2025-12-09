"use client";

import { useState } from "react";
import { BackButton } from "@/components/BackButton";

export default function InsightsPage() {
  const [keyword, setKeyword] = useState("");
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const generateReport = () => {
    setLoading(true);
    setTimeout(() => {
      setReport({
        keyword: keyword || "AI Agents",
        trending: "Yes - Growing 189% this week",
        why: "Increased adoption in enterprise automation, new frameworks like LangChain and AutoGPT gaining traction",
        adoption: "Early adopters: Tech companies, startups. 2,340 job postings in last 30 days",
        prediction: "Expected to grow 300% in next 6 months as more companies adopt AI automation",
        pros: ["High demand", "Future-proof skill", "High salaries"],
        cons: ["Rapidly changing", "Requires ML knowledge", "Limited resources"],
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <BackButton />
        
        <h1 className="text-4xl font-bold text-white mb-8">AI-Powered Insights</h1>

        {/* Search Input */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-purple-400/30 mb-8">
          <label className="text-white font-semibold mb-3 block">Enter a keyword to analyze</label>
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="e.g., Next.js, AI Agents, Web3"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="flex-1 bg-white/10 border border-purple-400/50 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-purple-400 placeholder-purple-300"
            />
            <button
              onClick={generateReport}
              disabled={loading}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition disabled:opacity-50"
            >
              {loading ? "Generating..." : "Generate Report"}
            </button>
          </div>
        </div>

        {/* Report */}
        {report && (
          <div className="space-y-6">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-purple-400/30">
              <h2 className="text-2xl font-bold text-white mb-4">📊 {report.keyword}</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-purple-200 font-semibold mb-2">Is it trending?</h3>
                  <p className="text-white">{report.trending}</p>
                </div>
                <div>
                  <h3 className="text-purple-200 font-semibold mb-2">Why it's trending</h3>
                  <p className="text-white">{report.why}</p>
                </div>
                <div>
                  <h3 className="text-purple-200 font-semibold mb-2">How it's being adopted</h3>
                  <p className="text-white">{report.adoption}</p>
                </div>
                <div>
                  <h3 className="text-purple-200 font-semibold mb-2">Future prediction</h3>
                  <p className="text-white">{report.prediction}</p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-green-500/20 backdrop-blur-lg rounded-2xl p-6 border border-green-400/30">
                <h3 className="text-xl font-bold text-white mb-4">✅ Pros</h3>
                <ul className="space-y-2">
                  {report.pros.map((pro: string, idx: number) => (
                    <li key={idx} className="text-green-200">• {pro}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-red-500/20 backdrop-blur-lg rounded-2xl p-6 border border-red-400/30">
                <h3 className="text-xl font-bold text-white mb-4">⚠️ Cons</h3>
                <ul className="space-y-2">
                  {report.cons.map((con: string, idx: number) => (
                    <li key={idx} className="text-red-200">• {con}</li>
                  ))}
                </ul>
              </div>
            </div>

            <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 rounded-xl font-bold hover:shadow-lg transition">
              📄 Export as PDF
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
