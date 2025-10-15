'use client';

export function SleepScoreGauge() {
  const score = 52147;
  const percentage = 90;

  return (
    <div className="relative w-64 h-64">
      {/* SVG Circle */}
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 200 200">
        {/* Background circle */}
        <circle
          cx="100"
          cy="100"
          r="80"
          fill="none"
          stroke="rgba(255, 255, 255, 0.1)"
          strokeWidth="20"
        />
        
        {/* Progress circle */}
        <circle
          cx="100"
          cy="100"
          r="80"
          fill="none"
          stroke="url(#gradient)"
          strokeWidth="20"
          strokeDasharray={`${percentage * 5.03} ${(100 - percentage) * 5.03}`}
          strokeLinecap="round"
          className="transition-all duration-1000"
        />
        
        {/* Gradient definition */}
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0052ff" />
            <stop offset="100%" stopColor="#7b3ff2" />
          </linearGradient>
        </defs>
      </svg>

      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-sm text-gray-400 mb-1">Hours Imp</div>
        <div className="text-4xl font-bold">{score.toLocaleString()}.</div>
      </div>

      {/* Percentage markers */}
      <div className="absolute top-2 right-8 text-sm font-medium text-primary">
        {percentage}%
      </div>
      <div className="absolute bottom-2 left-8 text-sm font-medium text-gray-400">
        0%
      </div>
    </div>
  );
}
