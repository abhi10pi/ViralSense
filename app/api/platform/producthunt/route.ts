import { NextResponse } from "next/server";

export async function GET() {
  const products = [
    { name: "AI Code Editor", icon: "🤖", description: "AI-powered code completion", category: "Developer Tools", upvotes: 1240 },
    { name: "Design System Pro", icon: "🎨", description: "Complete design system", category: "Design", upvotes: 890 },
    { name: "Analytics Dashboard", icon: "📊", description: "Real-time analytics", category: "Analytics", upvotes: 756 },
    { name: "Task Manager AI", icon: "✅", description: "AI task management", category: "Productivity", upvotes: 645 },
  ];

  const stats = { newProducts: 4, avgUpvotes: 882, topCategory: "Developer Tools", growth: 245 };

  return NextResponse.json({ products, stats });
}
