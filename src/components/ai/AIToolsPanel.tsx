'use client';

import { Satellite, Plus, Minus, Focus } from 'lucide-react';
import { useCityStore } from '@/store/cityStore';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';

export default function AIToolsPanel() {
  const heightMap = useCityStore((s) => s.heightMap);
  const zoomIn = useCityStore((s) => s.zoomIn);
  const zoomOut = useCityStore((s) => s.zoomOut);
  const resetView = useCityStore((s) => s.resetView);

  if (!heightMap) return null;

  return (
    <div className="absolute top-6 right-6 z-10 flex flex-col items-end gap-3 animate-fade-in">
      {/* AI Aerial Photography button */}
      <Button variant="glass" className="px-4 py-2.5 h-auto rounded-lg flex items-center gap-3 group">
        <div className="text-left">
          <p className="text-[10px] uppercase text-slate-400 font-bold tracking-wider group-hover:text-primary/70">
            View Mode
          </p>
          <p className="text-sm font-medium leading-none">AI Aerial Photography</p>
        </div>
        <div className="bg-primary/20 p-1.5 rounded-md text-primary">
          <Satellite className="w-5 h-5" />
        </div>
      </Button>

      {/* Zoom controls */}
      <div className="glass-panel p-1 rounded-lg flex flex-col gap-1">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" onClick={zoomIn} className="w-8 h-8">
              <Plus className="w-4 h-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="left">Zoom In</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" onClick={zoomOut} className="w-8 h-8">
              <Minus className="w-4 h-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="left">Zoom Out</TooltipContent>
        </Tooltip>
        <div className="h-px bg-white/10 my-0.5 w-6 mx-auto" />
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" onClick={resetView} className="w-8 h-8">
              <Focus className="w-4 h-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="left">Reset View</TooltipContent>
        </Tooltip>
      </div>
    </div>
  );
}
