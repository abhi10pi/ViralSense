import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { generateCampaignPack } from "@/lib/llm/generateCampaignPack";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { brandId, clusterId, platform } = body;

    const brand = await prisma.brand.findUnique({ where: { id: brandId } });
    const cluster = await prisma.trendCluster.findUnique({
      where: { id: clusterId },
      include: { timeSeries: true },
    });

    if (!brand || !cluster) {
      return NextResponse.json({ error: "Invalid brand or cluster" }, { status: 400 });
    }

    const campaigns = await generateCampaignPack({ brand, cluster, platform });

    // Save the first campaign if generated
    let saved = null;
    if (campaigns.length > 0) {
      const campaign = campaigns[0];
      saved = await prisma.campaignIdea.create({
        data: {
          brandId,
          clusterId,
          platform,
          viralScore: campaign.viralScore ?? 0,
          ideaSummary: campaign.core_idea ?? "",
          adCopy: campaign.hero_hook_line ?? "",
          reelScript: Array.isArray(campaign.reel_script) 
            ? campaign.reel_script.join("\n") 
            : campaign.reel_script ?? "",
          imagePrompt: campaign.visual_style ?? "",
        },
      });
    }

    return NextResponse.json({ campaigns, saved });
  } catch (error) {
    console.error("Campaign generation error:", error);
    return NextResponse.json({ error: "Failed to generate campaigns" }, { status: 500 });
  }
}