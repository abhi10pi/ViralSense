import { NextResponse } from "next/server";

export async function GET() {
  const stories = [
    { title: "Show HN: I built an AI code editor", points: 342, comments: 89, author: "johndoe", time: "2h ago" },
    { title: "React 19 is now stable", points: 521, comments: 156, author: "reactdev", time: "4h ago" },
    { title: "Why Rust is the future", points: 289, comments: 234, author: "rustfan", time: "6h ago" },
    { title: "OpenAI releases GPT-5", points: 1240, comments: 567, author: "airesearcher", time: "8h ago" },
  ];

  const stats = { totalStories: 4, avgPoints: 598, totalComments: 1046, engagement: 245 };

  return NextResponse.json({ stories, stats });
}
