"use client";

interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
  color: string;
}

const CATEGORIES: Category[] = [
  { id: "ai", name: "AI Technology", icon: "🤖", count: 24, color: "bg-red-50 text-red-700 border-red-200" },
  { id: "startup", name: "Startup Launches", icon: "🚀", count: 18, color: "bg-purple-50 text-purple-700 border-purple-200" },
  { id: "dev-tools", name: "Developer Tools", icon: "💻", count: 31, color: "bg-blue-50 text-blue-700 border-blue-200" },
  { id: "design", name: "Design & UI", icon: "🎨", count: 12, color: "bg-pink-50 text-pink-700 border-pink-200" },
  { id: "memes", name: "Internet Culture", icon: "😂", count: 8, color: "bg-yellow-50 text-yellow-700 border-yellow-200" },
  { id: "business", name: "Business & Tech", icon: "📊", count: 15, color: "bg-green-50 text-green-700 border-green-200" }
];

interface TrendCategoriesProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export function TrendCategories({ selectedCategory, onCategoryChange }: TrendCategoriesProps) {
  return (
    <div className="mb-8">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Browse by Category</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        <button
          onClick={() => onCategoryChange("all")}
          className={`p-4 rounded-xl border-2 text-center transition-all ${
            selectedCategory === "all"
              ? "bg-indigo-50 text-indigo-700 border-indigo-200"
              : "bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100"
          }`}
        >
          <div className="text-2xl mb-1">🌟</div>
          <div className="font-medium text-sm">All Trends</div>
          <div className="text-xs opacity-70">108 total</div>
        </button>
        
        {CATEGORIES.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`p-4 rounded-xl border-2 text-center transition-all ${
              selectedCategory === category.id
                ? category.color
                : "bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100"
            }`}
          >
            <div className="text-2xl mb-1">{category.icon}</div>
            <div className="font-medium text-sm">{category.name}</div>
            <div className="text-xs opacity-70">{category.count} trends</div>
          </button>
        ))}
      </div>
    </div>
  );
}