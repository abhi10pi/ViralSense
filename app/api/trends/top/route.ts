import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  console.log('API /trends/top called');
  try {
    const { searchParams } = new URL(req.url);
    const region = searchParams.get("region");
    const platform = searchParams.get("platform");
    console.log('Query params:', { region, platform });

    const clusters = await prisma.trendCluster.findMany({
      take: 20,
      include: {
        timeSeries: {
          orderBy: { date: "desc" },
          take: 1,
        },
        _count: {
          select: { contentItems: true }
        }
      },
      orderBy: {
        timeSeries: {
          _count: "desc"
        }
      }
    });

    // Filter by region/platform if provided
    const filteredClusters = clusters.filter(cluster => {
      if (region && !cluster.regions.includes(region)) return false;
      if (platform && !cluster.primaryPlatforms.includes(platform)) return false;
      return true;
    });

    const result = filteredClusters.map((c) => ({
      id: c.id,
      label: c.label,
      regions: c.regions,
      primaryPlatforms: c.primaryPlatforms,
      keywords: c.keywords,
      contentCount: c._count.contentItems,
      latestViralScore: c.timeSeries[0]?.viralScore ?? 0,
      latestPopularity: c.timeSeries[0]?.popularityScore ?? 0,
    }));

    console.log('Returning trends:', result.length);
    return NextResponse.json(result);
  } catch (error) {
    console.error("Error fetching trends:", error);
    return NextResponse.json({ error: "Failed to fetch trends" }, { status: 500 });
  }
}