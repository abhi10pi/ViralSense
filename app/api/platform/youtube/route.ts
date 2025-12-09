import { NextResponse } from "next/server";

export async function GET() {
  const videos = [
    { title: "Building a SaaS in 2025", category: "Tech", views: "1.2M", likes: "45K", time: "2d ago" },
    { title: "React 19 Tutorial", category: "Programming", views: "890K", likes: "32K", time: "1d ago" },
    { title: "AI Tools for Developers", category: "Tech", views: "2.1M", likes: "78K", time: "3d ago" },
    { title: "Next.js Full Course", category: "Programming", views: "1.5M", likes: "56K", time: "4d ago" },
  ];

  const stats = { trendingVideos: 4, totalViews: "5.6M", topCategory: "Tech", engagement: 234 };

  return NextResponse.json({ videos, stats });
}
