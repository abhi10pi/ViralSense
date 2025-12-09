"use client";

import { useState } from "react";

interface Props {
  clusterId: string;
}

export function GenerateCampaignButton({ clusterId }: Props) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [campaigns, setCampaigns] = useState<any[]>([]);

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      // For demo, we'll use a dummy brand ID
      const response = await fetch("/api/campaigns/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brandId: "demo-brand-id",
          clusterId,
          platform: "instagram",
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setCampaigns(data.campaigns || []);
      }
    } catch (error) {
      console.error("Failed to generate campaigns:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-4">
      <button
        onClick={handleGenerate}
        disabled={isGenerating}
        className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
      >
        {isGenerating ? "Generating..." : "Generate Campaign Pack"}
      </button>

      {campaigns.length > 0 && (
        <div className="space-y-4">
          <h3 className="font-semibold">Generated Campaigns:</h3>
          {campaigns.map((campaign, idx) => (
            <div key={idx} className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium">{campaign.short_name}</h4>
              <p className="text-sm text-gray-600 mt-1">{campaign.core_idea}</p>
              <div className="mt-2 text-xs text-gray-500">
                Viral Score: {campaign.viralScore}/100
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}