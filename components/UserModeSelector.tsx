"use client";

import { useState } from "react";

interface UserMode {
  id: string;
  name: string;
  icon: string;
  description: string;
  color: string;
}

const USER_MODES: UserMode[] = [
  {
    id: "beginner",
    name: "Beginner Mode",
    icon: "🌱",
    description: "Simple summaries, visuals, no technical terms",
    color: "bg-green-50 border-green-200 text-green-800"
  },
  {
    id: "creator",
    name: "Creator Mode", 
    icon: "🎨",
    description: "Hook ideas, reel scripts, content angles",
    color: "bg-purple-50 border-purple-200 text-purple-800"
  },
  {
    id: "founder",
    name: "Tech Founder Mode",
    icon: "🚀", 
    description: "Market signals, funding trends, competition analysis",
    color: "bg-blue-50 border-blue-200 text-blue-800"
  }
];

interface UserModeSelectorProps {
  selectedMode: string;
  onModeChange: (mode: string) => void;
}

export function UserModeSelector({ selectedMode, onModeChange }: UserModeSelectorProps) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border mb-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Choose Your Experience</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {USER_MODES.map((mode) => (
          <button
            key={mode.id}
            onClick={() => onModeChange(mode.id)}
            className={`p-4 rounded-lg border-2 text-left transition-all ${
              selectedMode === mode.id 
                ? mode.color + " border-opacity-100" 
                : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100"
            }`}
          >
            <div className="text-2xl mb-2">{mode.icon}</div>
            <h3 className="font-semibold mb-1">{mode.name}</h3>
            <p className="text-sm opacity-80">{mode.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
}