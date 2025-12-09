"use client";

interface ExamplePostsProps {
  contentItems: any[];
}

export function ExamplePosts({ contentItems }: ExamplePostsProps) {
  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'youtube': return '📺';
      case 'reddit': return '🔴';
      case 'google_trends': return '🔍';
      default: return '📱';
    }
  };

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'youtube': return 'bg-red-50 text-red-700 border-red-200';
      case 'reddit': return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'google_trends': return 'bg-blue-50 text-blue-700 border-blue-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getEngagementScore = (rawMeta: any) => {
    if (rawMeta?.viewCount) {
      const views = parseInt(rawMeta.viewCount);
      if (views > 1000000) return 'High';
      if (views > 100000) return 'Medium';
      return 'Low';
    }
    if (rawMeta?.score) {
      const score = parseInt(rawMeta.score);
      if (score > 1000) return 'High';
      if (score > 100) return 'Medium';
      return 'Low';
    }
    return 'Unknown';
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <div className="flex items-center gap-2 mb-6">
        <span className="text-2xl">💡</span>
        <h2 className="text-xl font-bold text-gray-900">Real Examples</h2>
        <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-sm">
          {contentItems.length} posts
        </span>
      </div>

      <div className="space-y-4">
        {contentItems.slice(0, 6).map((item, idx) => (
          <div key={item.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              {/* Thumbnail */}
              <div className="flex-shrink-0">
                {item.contentItem.thumbnailUrl ? (
                  <img 
                    src={item.contentItem.thumbnailUrl} 
                    alt="Thumbnail"
                    className="w-20 h-20 object-cover rounded-lg"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                ) : (
                  <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center text-2xl">
                    {getPlatformIcon(item.contentItem.platform)}
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPlatformColor(item.contentItem.platform)}`}>
                    {getPlatformIcon(item.contentItem.platform)} {item.contentItem.platform}
                  </span>
                  <span className="text-xs text-gray-500">
                    {new Date(item.contentItem.publishedAt).toLocaleDateString()}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    getEngagementScore(item.contentItem.rawMeta) === 'High' ? 'bg-green-100 text-green-700' :
                    getEngagementScore(item.contentItem.rawMeta) === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {getEngagementScore(item.contentItem.rawMeta)} Engagement
                  </span>
                </div>

                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                  {item.contentItem.title}
                </h3>

                {item.contentItem.description && (
                  <p className="text-sm text-gray-600 line-clamp-2 mb-2">
                    {item.contentItem.description}
                  </p>
                )}

                {/* Engagement Stats */}
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  {item.contentItem.rawMeta?.viewCount && (
                    <span>👀 {parseInt(item.contentItem.rawMeta.viewCount).toLocaleString()} views</span>
                  )}
                  {item.contentItem.rawMeta?.score && (
                    <span>⬆️ {item.contentItem.rawMeta.score} upvotes</span>
                  )}
                  {item.contentItem.rawMeta?.num_comments && (
                    <span>💬 {item.contentItem.rawMeta.num_comments} comments</span>
                  )}
                </div>
              </div>

              {/* Action Button */}
              <div className="flex-shrink-0">
                <button 
                  onClick={() => {
                    if (item.contentItem.rawMeta?.url) {
                      window.open(item.contentItem.rawMeta.url, '_blank');
                    }
                  }}
                  className="bg-indigo-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition"
                >
                  View Post
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Analysis Summary */}
      <div className="mt-6 bg-blue-50 p-4 rounded-lg">
        <h3 className="font-semibold text-blue-900 mb-2">🔍 Content Analysis</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div>
            <span className="font-medium text-blue-800">Common Themes:</span>
            <p className="text-blue-700">
              {contentItems.length > 0 && contentItems[0].contentItem.tags?.slice(0, 3).join(', ')}
            </p>
          </div>
          <div>
            <span className="font-medium text-blue-800">Best Performing:</span>
            <p className="text-blue-700">
              {contentItems.find(item => getEngagementScore(item.contentItem.rawMeta) === 'High')?.contentItem.platform || 'YouTube'} content
            </p>
          </div>
          <div>
            <span className="font-medium text-blue-800">Optimal Length:</span>
            <p className="text-blue-700">
              {contentItems.some(item => item.contentItem.platform === 'youtube') ? 'Short-form videos' : 'Concise posts'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}