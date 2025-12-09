import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const timeFilter = searchParams.get('time') || 'today';
    
    const now = new Date();
    let dateFilter = new Date();
    
    if (timeFilter === 'week') {
      dateFilter.setDate(now.getDate() - 7);
    } else if (timeFilter === 'month') {
      dateFilter.setMonth(now.getMonth() - 1);
    } else {
      dateFilter.setHours(now.getHours() - 24);
    }

    const platforms = ["youtube", "reddit", "hacker_news", "linkedin"];
    const result: any = { overall: [], byPlatform: {}, timeFilter };

    for (const platform of platforms) {
      const items = await prisma.contentItem.findMany({
        where: { 
          platform,
          createdAt: { gte: dateFilter }
        },
        take: 10,
        orderBy: { createdAt: "desc" },
      });
      
      const grouped: any = {};
      items.forEach(item => {
        const category = (item.rawMeta as any)?.category || 'General';
        if (!grouped[category]) grouped[category] = [];
        grouped[category].push(item);
      });
      
      result.byPlatform[platform] = { items, byCategory: grouped };
    }

    const allItems = await prisma.contentItem.findMany({
      where: { createdAt: { gte: dateFilter } },
      take: 15,
      orderBy: { createdAt: "desc" },
    });
    result.overall = allItems;

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
  }
}
