"use client";

import { useState, useEffect } from "react";

interface TrendSearchBarProps {
  onSearch: (query: string) => void;
  searchResults?: any[];
  isSearching?: boolean;
}

const POPULAR_SEARCHES = [
  "AI Agents", "React", "Figma", "Startup", "Web3", "Design System", 
  "Developer Tools", "Machine Learning", "Crypto", "Remote Work"
];

export function TrendSearchBar({ onSearch, searchResults = [], isSearching = false }: TrendSearchBarProps) {
  const [query, setQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (searchQuery: string) => {
    setQuery(searchQuery);
    onSearch(searchQuery);
    setShowSuggestions(false);
    setHasSearched(true);
  };

  const clearSearch = () => {
    setQuery("");
    onSearch("");
    setHasSearched(false);
  };

  return (
    <div className="mb-8">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => !query && setShowSuggestions(true)}
          onKeyPress={(e) => e.key === 'Enter' && handleSearch(query)}
          placeholder="What's trending about...? (e.g., AI, React, Figma)"
          className="w-full px-6 py-4 text-lg border-2 border-gray-200 rounded-2xl focus:border-indigo-500 focus:outline-none bg-white shadow-sm"
        />
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex gap-2">
          {query && (
            <button
              onClick={clearSearch}
              className="bg-gray-100 text-gray-600 px-3 py-2 rounded-lg font-medium hover:bg-gray-200 transition"
            >
              ✕
            </button>
          )}
          <button
            onClick={() => handleSearch(query)}
            className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-medium hover:bg-indigo-700 transition"
          >
            🔍 Search
          </button>
        </div>
      </div>

      {/* Search Results */}
      {hasSearched && (
        <div className="mt-4">
          {isSearching ? (
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="flex items-center gap-3">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-indigo-600"></div>
                <span className="text-gray-600">Searching for "{query}"...</span>
              </div>
            </div>
          ) : searchResults.length > 0 ? (
            <div className="bg-white p-4 rounded-xl shadow-sm border">
              <h3 className="font-semibold text-gray-900 mb-3">
                Found {searchResults.length} trends for "{query}"
              </h3>
              <div className="grid gap-3">
                {searchResults.slice(0, 3).map((trend, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <h4 className="font-medium text-gray-900">{trend.label}</h4>
                      <p className="text-sm text-gray-600">
                        {trend.platforms?.join(", ")} • Viral Score: {trend.viralScore}
                      </p>
                    </div>
                    <button className="bg-indigo-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-indigo-700">
                      View
                    </button>
                  </div>
                ))}
              </div>
              {searchResults.length > 3 && (
                <p className="text-sm text-gray-500 mt-3 text-center">
                  +{searchResults.length - 3} more results below
                </p>
              )}
            </div>
          ) : (
            <div className="bg-white p-6 rounded-xl shadow-sm border text-center">
              <div className="text-4xl mb-2">🔍</div>
              <h3 className="font-semibold text-gray-900 mb-1">No trends found for "{query}"</h3>
              <p className="text-gray-600 text-sm">Try a different search term or browse categories below</p>
            </div>
          )}
        </div>
      )}

      {/* Popular Searches (only show when not searched) */}
      {showSuggestions && !hasSearched && (
        <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-xl shadow-lg mt-2 p-4 z-10">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Popular Searches</h3>
          <div className="flex flex-wrap gap-2">
            {POPULAR_SEARCHES.map((search, idx) => (
              <button
                key={idx}
                onClick={() => handleSearch(search)}
                className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm hover:bg-indigo-100 hover:text-indigo-700 transition"
              >
                {search}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Click outside to close */}
      {showSuggestions && (
        <div 
          className="fixed inset-0 z-0" 
          onClick={() => setShowSuggestions(false)}
        />
      )}
    </div>
  );
}