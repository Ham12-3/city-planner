'use client';

import { useCityStore } from '@/store/cityStore';

export default function TrafficLegend() {
  const heightMap = useCityStore((s) => s.heightMap);
  const roads = useCityStore((s) => s.roads);
  const trafficDensity = useCityStore((s) => s.trafficDensity);

  if (!heightMap || roads.length === 0 || trafficDensity === 0) return null;

  const densityLabel = trafficDensity > 66 ? 'High' : trafficDensity > 33 ? 'Medium' : 'Low';

  return (
    <div className="absolute top-6 left-6 z-10 animate-fade-in">
      <div className="glass-panel rounded-lg p-3 space-y-2 min-w-[160px]">
        <div className="flex items-center justify-between">
          <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
            Traffic Density
          </span>
          <span className="text-xs font-bold text-primary">{densityLabel}</span>
        </div>

        {/* Gradient bar */}
        <div className="h-2 rounded-full overflow-hidden"
          style={{
            background: 'linear-gradient(to right, #22c55e, #eab308, #ef4444)',
          }}
        />

        <div className="flex justify-between text-[9px] text-slate-500">
          <span>Low</span>
          <span>Medium</span>
          <span>High</span>
        </div>

        <div className="text-center">
          <span className="text-lg font-bold font-mono text-white">{trafficDensity}%</span>
        </div>
      </div>
    </div>
  );
}
