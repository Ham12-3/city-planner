'use client';

import { cn } from '@/lib/utils';

interface GlassPanelProps {
  children: React.ReactNode;
  className?: string;
  intensity?: 'light' | 'medium' | 'heavy';
}

export default function GlassPanel({
  children,
  className,
  intensity = 'medium',
}: GlassPanelProps) {
  const intensityClass = {
    light: 'glass-light',
    medium: 'glass',
    heavy: 'glass-heavy',
  };

  return (
    <div className={cn(intensityClass[intensity], 'rounded-2xl', className)}>
      {children}
    </div>
  );
}
