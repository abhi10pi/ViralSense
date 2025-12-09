import { NextResponse } from "next/server";

export async function GET() {
  const topics = [
    { title: "AI in Enterprise", description: "Companies adopting AI", hashtags: ["AI", "Innovation", "Technology"] },
    { title: "Remote Work 2025", description: "Hybrid models", hashtags: ["RemoteWork", "FutureOfWork"] },
    { title: "Tech Leadership", description: "Leading tech teams", hashtags: ["Leadership", "Management"] },
  ];

  const skills = [
    { name: "Next.js", demand: 95, jobs: "2,340" },
    { name: "TypeScript", demand: 88, jobs: "3,120" },
    { name: "AI/ML", demand: 92, jobs: "1,890" },
    { name: "React", demand: 85, jobs: "4,560" },
  ];

  const stats = { trendingTopics: 3, jobPostings: "11.9K", topSkill: "Next.js", growth: 189 };

  return NextResponse.json({ topics, skills, stats });
}
