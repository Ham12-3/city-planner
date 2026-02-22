'use client';

import { useCityStore } from '@/store/cityStore';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export default function ThumbnailStrip() {
  const heightMap = useCityStore((s) => s.heightMap);
  const hubs = useCityStore((s) => s.hubs);
  const roads = useCityStore((s) => s.roads);
  const generateTime = useCityStore((s) => s.generateTime);
  const aiImageHistory = useCityStore((s) => s.aiImageHistory);
  const setAIImage = useCityStore((s) => s.setAIImage);
  const setShowAIModal = useCityStore((s) => s.setShowAIModal);
  const setSelectedPoint = useCityStore((s) => s.setSelectedPoint);

  if (!heightMap) return null;

  const polyCount = heightMap.width * heightMap.height * 2; // two triangles per quad
  const polyLabel =
    polyCount >= 1_000_000
      ? `${(polyCount / 1_000_000).toFixed(1)}M`
      : `${(polyCount / 1_000).toFixed(0)}K`;

  const gridLabel = `${heightMap.width}x${heightMap.height}`;

  // Placeholder cards when no history
  const placeholders = [
    { label: 'Financial Dist.' },
    { label: 'Central Park' },
    { label: 'Industrial Sec. 7' },
    { label: 'Residential A' },
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 z-10 bg-gradient-to-t from-bg-dark via-bg-dark/95 to-transparent pb-6 pt-12 px-8">
      <div className="flex items-end justify-between">
        {/* Stats display */}
        <div className="hidden lg:flex gap-8 mb-4">
          <div className="flex flex-col">
            <span className="text-xs text-slate-400 uppercase tracking-widest mb-1">
              Grid Size
            </span>
            <span className="text-xl font-bold text-white font-mono">
              {gridLabel}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-slate-400 uppercase tracking-widest mb-1">
              Render Time
            </span>
            <span className="text-xl font-bold text-primary font-mono">
              {generateTime !== null ? `${generateTime}s` : '—'}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-slate-400 uppercase tracking-widest mb-1">
              Polygons
            </span>
            <span className="text-xl font-bold text-white font-mono">{polyLabel}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-slate-400 uppercase tracking-widest mb-1">
              Hubs
            </span>
            <span className="text-xl font-bold text-white font-mono">{hubs.length}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-slate-400 uppercase tracking-widest mb-1">
              Roads
            </span>
            <span className="text-xl font-bold text-white font-mono">{roads.length}</span>
          </div>
        </div>

        {/* Thumbnails strip */}
        <div className="flex flex-col gap-3 w-full lg:w-auto">
          <div className="flex items-center justify-between lg:justify-end gap-4 text-xs font-bold uppercase tracking-widest text-slate-400">
            <span>Neighborhood Renders</span>
            {aiImageHistory.length > 0 && (
              <Button variant="ghost" size="sm" className="text-primary hover:underline px-0 h-auto text-xs font-bold uppercase tracking-widest">
                View All
              </Button>
            )}
          </div>

          <div className="flex gap-4 overflow-x-auto pb-2">
            {aiImageHistory.length > 0
              ? aiImageHistory.slice(0, 4).map((img, i) => (
                  <button
                    key={img.id}
                    onClick={() => {
                      setAIImage(img.url);
                      setSelectedPoint(img.point);
                      setShowAIModal(true);
                    }}
                    className={`relative group cursor-pointer flex-none w-48 h-32 rounded-lg overflow-hidden transition-all ${
                      i === 0
                        ? 'border-2 border-primary shadow-[0_0_15px_rgba(13,185,242,0.3)]'
                        : 'border border-surface-accent hover:border-primary'
                    }`}
                  >
                    {i === 0 && (
                      <Badge className="absolute top-2 right-2 z-20">
                        ACTIVE
                      </Badge>
                    )}
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                      style={{ backgroundImage: `url(${img.url})` }}
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                    <div className="absolute bottom-2 left-2 right-2 flex justify-between items-end">
                      <span className="text-xs font-medium text-white drop-shadow-md">
                        {img.label || `${img.biome} zone`}
                      </span>
                    </div>
                  </button>
                ))
              : placeholders.map((p, i) => (
                  <div
                    key={i}
                    className="relative flex-none w-48 h-32 rounded-lg overflow-hidden border border-surface-accent bg-surface-dark/50"
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-8 h-8 rounded-full border border-dashed border-surface-accent" />
                    </div>
                    <div className="absolute bottom-2 left-2">
                      <span className="text-xs font-medium text-slate-500">{p.label}</span>
                    </div>
                  </div>
                ))}
          </div>
        </div>
      </div>
    </div>
  );
}
