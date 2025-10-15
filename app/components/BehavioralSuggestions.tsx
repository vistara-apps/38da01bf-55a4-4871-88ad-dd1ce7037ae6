'use client';

import { Clock, Monitor, Coffee, Moon } from 'lucide-react';

export function BehavioralSuggestions() {
  const metrics = [
    { label: 'Dinner Time', value: '1,504', icon: Clock, color: 'text-pink-500' },
    { label: 'Screen Time', value: '104,50x', icon: Monitor, color: 'text-orange-500' },
    { label: 'Caffeine', value: '1.1K', icon: Coffee, color: 'text-purple-500' },
    { label: 'Screen Time', value: '168k', icon: Moon, color: 'text-red-500' },
  ];

  return (
    <div className="glass-card p-6">
      <h2 className="text-xl font-bold mb-2">Behavioral Suggestions</h2>
      <p className="text-sm text-gray-400 mb-6">Sleep quality quality prediction score.</p>

      <div className="mb-6">
        <div className="text-sm text-gray-400 mb-2">Wearable Data</div>
        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-green-500 text-2xl">+</span>
          <span className="text-4xl font-bold">1,504</span>
          <span className="text-2xl text-gray-400">104,50x</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {metrics.map((metric, index) => (
          <div key={index} className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${metric.color.replace('text-', 'bg-')}`}></div>
            <div>
              <div className="text-xs text-gray-400">{metric.label}</div>
              <div className="text-sm font-medium">{metric.value}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
