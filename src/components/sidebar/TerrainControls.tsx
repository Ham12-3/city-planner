'use client';

import { Mountain, Shuffle } from 'lucide-react';
import { useCityStore } from '@/store/cityStore';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';

export default function TerrainControls() {
  const roughness = useCityStore((s) => s.roughness);
  const waterLevel = useCityStore((s) => s.waterLevel);
  const erosionEnabled = useCityStore((s) => s.erosionEnabled);
  const terrainConfig = useCityStore((s) => s.terrainConfig);
  const setRoughness = useCityStore((s) => s.setRoughness);
  const setWaterLevel = useCityStore((s) => s.setWaterLevel);
  const setErosionEnabled = useCityStore((s) => s.setErosionEnabled);
  const setTerrainConfig = useCityStore((s) => s.setTerrainConfig);

  return (
    <div className="flex flex-col gap-3">
      {/* Section header */}
      <div className="flex items-center gap-2 text-primary mb-1">
        <Mountain className="w-5 h-5" />
        <h3 className="text-sm font-bold uppercase tracking-wider">Terrain Analysis</h3>
      </div>

      {/* Controls card */}
      <div className="bg-bg-dark p-4 rounded-xl border border-surface-accent space-y-4">
        {/* Seed */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-slate-300">
            <span>Seed</span>
            <span className="font-mono text-primary">{terrainConfig.seed}</span>
          </div>
          <div className="flex gap-2">
            <Input
              type="number"
              value={terrainConfig.seed}
              onChange={(e) => setTerrainConfig({ seed: parseInt(e.target.value) || 0 })}
              className="flex-1 h-8 font-mono"
            />
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 shrink-0"
                  onClick={() => setTerrainConfig({ seed: Math.floor(Math.random() * 99999) })}
                >
                  <Shuffle className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Randomize seed</TooltipContent>
            </Tooltip>
          </div>
        </div>

        {/* Roughness */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-slate-300">
            <span>Roughness</span>
            <span className="font-mono text-primary">{roughness}%</span>
          </div>
          <Slider
            min={0}
            max={100}
            step={1}
            value={[roughness]}
            onValueChange={([v]) => setRoughness(v)}
          />
        </div>

        {/* Water Level */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-slate-300">
            <span>Water Level</span>
            <span className="font-mono text-primary">{waterLevel}%</span>
          </div>
          <Slider
            min={0}
            max={100}
            step={1}
            value={[waterLevel]}
            onValueChange={([v]) => setWaterLevel(v)}
          />
        </div>

        {/* Erosion toggle */}
        <div className="flex items-center justify-between pt-1">
          <span className="text-xs text-slate-400">Erosion Simulation</span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={erosionEnabled}
              onChange={(e) => setErosionEnabled(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-9 h-5 bg-surface-accent peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary" />
          </label>
        </div>
      </div>
    </div>
  );
}
