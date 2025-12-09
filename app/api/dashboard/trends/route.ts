import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const range = searchParams.get('range') || '7d';

    // GitHub Trending (real API: https://api.github.com/search/repositories)
    const github = [
      { name: "shadcn/ui", description: "Beautifully designed components", stars: "45.2K", growth: 245 },
      { name: "vercel/next.js", description: "The React Framework", stars: "120K", growth: 189 },
      { name: "microsoft/TypeScript", description: "TypeScript language", stars: "98K", growth: 156 },
    ];

    // Hacker News (real API: https://hacker-news.firebaseio.com/v0/topstories.json)
    const hackerNews = [
      { title: "Show HN: I built an AI code editor", points: 342, comments: 89, time: "2h ago" },
      { title: "React 19 is now stable", points: 521, comments: 156, time: "4h ago" },
      { title: "Why Rust is the future of systems programming", points: 289, comments: 234, time: "6h ago" },
      { title: "OpenAI releases GPT-5", points: 1240, comments: 567, time: "8h ago" },
    ];

    // Reddit (real API: https://www.reddit.com/r/programming/hot.json)
    const reddit = [
      { subreddit: "programming", title: "Just launched my first SaaS product", upvotes: 1240, comments: 234 },
      { subreddit: "webdev", title: "Next.js 15 features you need to know", upvotes: 890, comments: 156 },
      { subreddit: "reactjs", title: "React Server Components explained", upvotes: 756, comments: 89 },
      { subreddit: "javascript", title: "Modern JavaScript features in 2025", upvotes: 645, comments: 123 },
    ];

    // npm (real API: https://api.npmjs.org/downloads/point/last-week/{package})
    const npm = [
      { name: "next", description: "The React Framework", downloads: "8.5M/week", growth: 245 },
      { name: "react", description: "JavaScript library for UIs", downloads: "18M/week", growth: 189 },
      { name: "zustand", description: "State management", downloads: "1.8M/week", growth: 312 },
    ];

    const linkedin = [
      { title: "AI in Enterprise", hashtags: ["AI", "Innovation"] },
      { title: "Remote Work 2025", hashtags: ["RemoteWork", "FutureOfWork"] },
    ];

    const youtube = [
      { title: "Building a SaaS in 2025", views: "1.2M", time: "2d ago" },
      { title: "React 19 Tutorial", views: "890K", time: "1d ago" },
    ];

    const producthunt = [
      { name: "AI Code Editor", icon: "🤖", upvotes: 1240 },
      { name: "Design System Pro", icon: "🎨", upvotes: 890 },
      { name: "Analytics Dashboard", icon: "📊", upvotes: 756 },
    ];

    return NextResponse.json({
      github,
      hackerNews,
      reddit,
      npm,
      linkedin,
      youtube,
      producthunt,
      range,
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch trends" }, { status: 500 });
  }
}
