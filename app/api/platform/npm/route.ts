import { NextResponse } from "next/server";

export async function GET() {
  const packages = [
    { name: "next", description: "The React Framework", downloads: "8.5M/week", growth: 245 },
    { name: "react", description: "JavaScript library for UIs", downloads: "18M/week", growth: 189 },
    { name: "zustand", description: "State management", downloads: "1.8M/week", growth: 312 },
    { name: "shadcn-ui", description: "UI components", downloads: "2.1M/week", growth: 278 },
  ];

  const stats = { totalPackages: 4, totalDownloads: "30.4M", topCategory: "React", growth: 256 };

  return NextResponse.json({ packages, stats });
}
