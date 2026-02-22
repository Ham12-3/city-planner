'use client';

import { TrafficCone } from 'lucide-react';
import { useCityStore } from '@/store/cityStore';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';

export default function TrafficControls() {
  const trafficDensity = useCityStore((s) => s.trafficDensity);
  const setTrafficDensity = useCityStore((s) => s.setTrafficDensity);

  const densityLabel = trafficDensity > 66 ? 'High' : trafficDensity > 33 ? 'Medium' : 'Low';
  const badgeVariant =
    trafficDensity > 66 ? 'default' : trafficDensity > 33 ? 'warning' : 'success';

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2 text-primary mb-1">
        <TrafficCone className="w-5 h-5" />
        <h3 className="text-sm font-bold uppercase tracking-wider">Traffic Sim</h3>
      </div>

      <div className="bg-bg-dark p-4 rounded-xl border border-surface-accent space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs text-slate-300">
            <span>Density</span>
            <Badge variant={badgeVariant}>{densityLabel}</Badge>
          </div>
          <Slider
            min={0}
            max={100}
            step={1}
            value={[trafficDensity]}
            onValueChange={([v]) => setTrafficDensity(v)}
          />
        </div>
      </div>
    </div>
  );
}
