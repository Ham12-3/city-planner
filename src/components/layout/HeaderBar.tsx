'use client';

import { LayoutGrid, Bell, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';

export default function HeaderBar() {
  return (
    <header className="flex-none h-16 border-b border-surface-accent bg-surface-dark px-6 flex items-center justify-between z-20">
      {/* Left — Brand */}
      <div className="flex items-center gap-3">
        <div className="size-8 text-primary flex items-center justify-center bg-primary/10 rounded-lg">
          <LayoutGrid className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-white text-lg font-bold tracking-tight leading-none">
            CityOS <span className="text-primary font-normal">Planner</span>
          </h1>
          <p className="text-slate-400 text-xs font-mono">v2.4.0 Alpha Build</p>
        </div>
      </div>

      {/* Right — Status + Actions */}
      <div className="flex items-center gap-4">
        {/* System Online badge */}
        <Badge variant="success" className="hidden md:inline-flex gap-2 rounded-full px-3 py-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="uppercase tracking-wider">System Online</span>
        </Badge>

        <div className="flex gap-2">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon">
                <Bell className="w-[18px] h-[18px]" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Notifications</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon">
                <Settings className="w-[18px] h-[18px]" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Settings</TooltipContent>
          </Tooltip>
          <div className="w-9 h-9 rounded-full bg-primary/20 border border-primary text-primary flex items-center justify-center font-bold text-sm">
            JD
          </div>
        </div>
      </div>
    </header>
  );
}
