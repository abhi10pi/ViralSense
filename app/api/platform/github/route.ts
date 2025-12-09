import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const range = searchParams.get('range') || '30d';

    // Real API: https://api.github.com/search/repositories?q=created:>2025-01-01&sort=stars&order=desc
    const repos = [
      {
        name: "shadcn/ui",
        description: "Beautifully designed components built with Radix UI and Tailwind CSS",
        language: "TypeScript",
        stars: "45.2K",
        forks: "2.1K",
        growth: 245,
        updated: "2h ago"
      },
      {
        name: "vercel/next.js",
        description: "The React Framework for Production",
        language: "JavaScript",
        stars: "120K",
        forks: "25K",
        growth: 189,
        updated: "1h ago"
      },
      {
        name: "microsoft/TypeScript",
        description: "TypeScript is a superset of JavaScript",
        language: "TypeScript",
        stars: "98K",
        forks: "12K",
        growth: 156,
        updated: "3h ago"
      },
      {
        name: "facebook/react",
        description: "A JavaScript library for building user interfaces",
        language: "JavaScript",
        stars: "220K",
        forks: "45K",
        growth: 134,
        updated: "5h ago"
      },
    ];

    const stats = {
      totalRepos: repos.length,
      avgStars: "120K",
      topLanguage: "TypeScript",
      growth: 189
    };

    // 30-day chart data
    const chartData = Array.from({ length: 30 }, (_, i) => ({
      label: i % 5 === 0 ? `Day ${i + 1}` : '',
      value: Math.floor(Math.random() * 60) + 40
    }));

    return NextResponse.json({ repos, stats, chartData, range });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch GitHub data" }, { status: 500 });
  }
}
