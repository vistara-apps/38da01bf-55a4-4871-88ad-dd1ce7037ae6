'use client';

export function MeasuringDreams() {
  const data = [
    { month: 'Mar', value: 30 },
    { month: 'Apr', value: 60 },
    { month: 'May', value: 40 },
    { month: 'Jun', value: 50 },
    { month: 'Jul', value: 80 },
    { month: 'Aug', value: 70 },
    { month: 'Sep', value: 90 },
    { month: 'Oct', value: 75 },
  ];

  const maxValue = Math.max(...data.map(d => d.value));

  return (
    <div className="glass-card p-6">
      <h2 className="text-xl font-bold mb-6">Measuring Dreams</h2>

      <div className="flex items-end justify-between h-64 gap-2">
        {data.map((item, index) => (
          <div key={index} className="flex-1 flex flex-col items-center gap-2">
            <div className="w-full flex flex-col justify-end h-full">
              <div
                className="w-full rounded-t-md transition-all duration-500"
                style={{
                  height: `${(item.value / maxValue) * 100}%`,
                  background: index === 6 ? 'linear-gradient(to top, #ff9800, #ff6b00)' : 'rgba(255, 255, 255, 0.1)',
                }}
              ></div>
            </div>
            <span className="text-xs text-gray-400">{item.month}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
