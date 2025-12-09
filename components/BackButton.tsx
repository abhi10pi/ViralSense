"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";

export function BackButton() {
  const router = useRouter();

  return (
    <div className="flex gap-2 mb-6">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition"
      >
        ← Back
      </button>
      <Link
        href="/"
        className="flex items-center gap-2 px-4 py-2 bg-indigo-100 hover:bg-indigo-200 text-indigo-700 rounded-lg font-medium transition"
      >
        🏠 Home
      </Link>
    </div>
  );
}
