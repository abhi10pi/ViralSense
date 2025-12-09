import { NextResponse } from "next/server";

export async function GET() {
  const posts = [
    { subreddit: "programming", title: "Just launched my first SaaS", upvotes: 1240, comments: 234, time: "3h ago" },
    { subreddit: "webdev", title: "Next.js 15 features", upvotes: 890, comments: 156, time: "5h ago" },
    { subreddit: "reactjs", title: "React Server Components", upvotes: 756, comments: 89, time: "7h ago" },
    { subreddit: "javascript", title: "Modern JS in 2025", upvotes: 645, comments: 123, time: "9h ago" },
  ];

  const stats = { totalPosts: 4, avgUpvotes: 882, topSubreddit: "programming", engagement: 189 };

  return NextResponse.json({ posts, stats });
}
