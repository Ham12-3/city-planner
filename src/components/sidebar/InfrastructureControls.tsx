'use client';

import { Building2, Grid3X3, Factory, TreePine, CheckCircle2 } from 'lucide-react';
import { useCityStore } from '@/store/cityStore';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';

interface LayerItemProps {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}

function LayerItem({ icon, label, active, onClick }: LayerItemProps) {
  return (
    <Button
      variant="ghost"
      onClick={onClick}
      className="flex items-center justify-between p-2 h-auto w-full rounded-lg"
    >
      <div className="flex items-center gap-3">
        <span className="text-slate-400">{icon}</span>
        <span className="text-sm text-slate-200">{label}</span>
      </div>
      {active ? (
        <CheckCircle2 className="w-4 h-4 text-primary" />
      ) : (
        <div className="w-4 h-4 rounded-full border border-slate-500" />
      )}
    </Button>
  );
}

export default function InfrastructureControls() {
  const layers = useCityStore((s) => s.infrastructureLayers);
  const setLayer = useCityStore((s) => s.setInfrastructureLayer);
  const cityConfig = useCityStore((s) => s.cityConfig);
  const setCityConfig = useCityStore((s) => s.setCityConfig);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2 text-primary mb-1">
        <Building2 className="w-5 h-5" />
        <h3 className="text-sm font-bold uppercase tracking-wider">Infrastructure</h3>
      </div>

      <div className="bg-bg-dark p-4 rounded-xl border border-surface-accent space-y-3">
        {/* Hub count slider */}
        <div className="space-y-2 pb-2 border-b border-surface-accent">
          <div className="flex justify-between text-xs text-slate-300">
            <span>Hub Count</span>
            <span className="font-mono text-primary">{cityConfig.hubCount}</span>
          </div>
          <Slider
            min={2}
            max={15}
            step={1}
            value={[cityConfig.hubCount]}
            onValueChange={([v]) => setCityConfig({ hubCount: v })}
          />
        </div>

        <LayerItem
          icon={<Grid3X3 className="w-5 h-5" />}
          label="Residential Grid"
          active={layers.residential}
          onClick={() => setLayer('residential', !layers.residential)}
        />
        <LayerItem
          icon={<Factory className="w-5 h-5" />}
          label="Industrial Zones"
          active={layers.industrial}
          onClick={() => setLayer('industrial', !layers.industrial)}
        />
        <LayerItem
          icon={<TreePine className="w-5 h-5" />}
          label="Green Spaces"
          active={layers.greenSpaces}
          onClick={() => setLayer('greenSpaces', !layers.greenSpaces)}
        />
      </div>
    </div>
  );
}
