'use client';

import * as React from 'react';
import * as SliderPrimitive from '@radix-ui/react-slider';
import { cn } from '@/lib/utils';

const Slider = React.forwardRef<
  React.ComponentRef<typeof SliderPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>
>(({ className, ...props }, ref) => (
  <SliderPrimitive.Root
    ref={ref}
    className={cn(
      'relative flex w-full touch-none select-none items-center group',
      className
    )}
    {...props}
  >
    <SliderPrimitive.Track className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-surface-overlay">
      <SliderPrimitive.Range className="absolute h-full bg-accent rounded-full transition-all" />
    </SliderPrimitive.Track>
    <SliderPrimitive.Thumb className="block h-4 w-4 rounded-full bg-accent shadow-[0_0_10px_oklch(0.75_0.18_195/0.5)] ring-0 transition-all duration-200 hover:scale-125 hover:shadow-[0_0_16px_oklch(0.75_0.18_195/0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 active:scale-110 cursor-grab active:cursor-grabbing" />
  </SliderPrimitive.Root>
));
Slider.displayName = SliderPrimitive.Root.displayName;

export { Slider };
