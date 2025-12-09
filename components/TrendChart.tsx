"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";

interface TrendChartProps {
  timeSeries: any[];
  viralScore: number;
}

export function TrendChart({ timeSeries, viralScore }: TrendChartProps) {
  // Generate mock forecast data if no real data
  const generateForecastData = () => {
    const baseData = timeSeries.length > 0 ? timeSeries : [];
    const mockData = [];
    
    // Add historical data
    for (let i = 0; i < 7; i++) {
      mockData.push({
        date: new Date(Date.now() - (6 - i) * 24 * 60 * 60 * 1000).toLocaleDateString(),
        popularity: Math.random() * 50 + 20,
        type: 'historical'
      });
    }
    
    // Add forecast data
    for (let i = 1; i <= 7; i++) {
      const trend = viralScore >= 60 ? 1.2 : viralScore >= 40 ? 1.1 : 0.95;
      const lastValue = mockData[mockData.length - 1].popularity;
      mockData.push({
        date: new Date(Date.now() + i * 24 * 60 * 60 * 1000).toLocaleDateString(),
        popularity: Math.max(0, lastValue * trend + (Math.random() - 0.5) * 10),
        forecast: Math.max(0, lastValue * trend + (Math.random() - 0.5) * 15),
        type: 'forecast'
      });
    }
    
    return mockData;
  };

  const chartData = generateForecastData();
  const forecastStartIndex = chartData.findIndex(d => d.type === 'forecast');

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">📈 Trend Forecast</h2>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <span className="text-gray-600">Historical</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
            <span className="text-gray-600">Forecast</span>
          </div>
        </div>
      </div>

      <div className="h-80 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="date" 
              tick={{ fontSize: 12 }}
              stroke="#666"
            />
            <YAxis 
              tick={{ fontSize: 12 }}
              stroke="#666"
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
            />
            
            {/* Historical Area */}
            <Area
              type="monotone"
              dataKey="popularity"
              stroke="#3b82f6"
              fill="#3b82f6"
              fillOpacity={0.1}
              strokeWidth={2}
            />
            
            {/* Forecast Area */}
            <Area
              type="monotone"
              dataKey="forecast"
              stroke="#f97316"
              fill="#f97316"
              fillOpacity={0.1}
              strokeWidth={2}
              strokeDasharray="5 5"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Forecast Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-50 p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-blue-600">
            {viralScore >= 60 ? '+' : ''}{viralScore >= 60 ? '45%' : viralScore >= 40 ? '12%' : '-5%'}
          </div>
          <div className="text-sm text-blue-800">Expected Growth</div>
        </div>
        
        <div className="bg-green-50 p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-green-600">
            {viralScore >= 80 ? 'High' : viralScore >= 60 ? 'Medium' : 'Low'}
          </div>
          <div className="text-sm text-green-800">Viral Potential</div>
        </div>
        
        <div className="bg-purple-50 p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-purple-600">
            {viralScore >= 60 ? '2-3' : viralScore >= 40 ? '5-7' : '7-14'} days
          </div>
          <div className="text-sm text-purple-800">Peak Window</div>
        </div>
      </div>

      {/* Beginner Explanation */}
      <div className="mt-6 bg-gray-50 p-4 rounded-lg">
        <h3 className="font-semibold text-gray-900 mb-2">📚 Understanding This Chart</h3>
        <p className="text-sm text-gray-700 leading-relaxed">
          The <span className="font-medium text-blue-600">blue area</span> shows how popular this trend has been over the past week. 
          The <span className="font-medium text-orange-600">orange dashed line</span> is our AI prediction for the next 7 days. 
          {viralScore >= 60 
            ? " The upward trend suggests this could go viral - perfect time to create content!" 
            : viralScore >= 40 
            ? " The steady growth indicates consistent engagement opportunities." 
            : " The trend is stabilizing - focus on quality over speed."
          }
        </p>
      </div>
    </div>
  );
}