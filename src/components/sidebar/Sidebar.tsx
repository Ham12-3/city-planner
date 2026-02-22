'use client';

import { Bot } from 'lucide-react';
import { useCityStore } from '@/store/cityStore';
import { Button } from '@/components/ui/button';
import TerrainControls from './TerrainControls';
import InfrastructureControls from './InfrastructureControls';
import TrafficControls from './TrafficControls';

export default function Sidebar() {
  const generate = useCityStore((s) => s.generate);
  const isGenerating = useCityStore((s) => s.isGenerating);

  return (
    <aside className="w-80 flex-none bg-surface-dark border-r border-surface-accent flex flex-col z-10 overflow-y-auto">
      {/* Scrollable controls */}
      <div className="p-5 flex flex-col gap-6 flex-1">
        <TerrainControls />
        <InfrastructureControls />
        <TrafficControls />
      </div>

      {/* Bottom — Generate button */}
      <div className="mt-auto p-5 border-t border-surface-accent bg-bg-dark">
        <Button
          variant="default"
          size="lg"
          onClick={generate}
          disabled={isGenerating}
          className="group relative w-full font-bold uppercase tracking-wide overflow-hidden"
        >
          {/* Hover sweep effect */}
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          {isGenerating ? (
            <>
              <div className="relative z-10 w-5 h-5 border-2 border-surface-base border-t-transparent rounded-full animate-spin" />
              <span className="relative z-10">Generating...</span>
            </>
          ) : (
            <>
              <Bot className="w-5 h-5 relative z-10" />
              <span className="relative z-10">Generate Map</span>
            </>
          )}
        </Button>
      </div>
    </aside>
  );
}
