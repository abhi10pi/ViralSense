import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

interface Params {
  params: { id: string };
}

export async function GET(req: NextRequest, { params }: Params) {
  try {
    const trend = await prisma.trendCluster.findUnique({
      where: { id: params.id },
      include: {
        timeSeries: {
          orderBy: { date: "asc" },
        },
        contentItems: {
          include: { contentItem: true },
          take: 10,
        },
      },
    });

    if (!trend) {
      return NextResponse.json({ error: "Trend not found" }, { status: 404 });
    }

    return NextResponse.json(trend);
  } catch (error) {
    console.error("Error fetching trend:", error);
    return NextResponse.json({ error: "Failed to fetch trend" }, { status: 500 });
  }
}