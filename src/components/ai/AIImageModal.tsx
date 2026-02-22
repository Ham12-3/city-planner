'use client';

import { useCityStore } from '@/store/cityStore';
import Spinner from '@/components/shared/Spinner';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

export default function AIImageModal() {
  const showAIModal = useCityStore((s) => s.showAIModal);
  const aiImageUrl = useCityStore((s) => s.aiImageUrl);
  const aiImageLoading = useCityStore((s) => s.aiImageLoading);
  const aiImageError = useCityStore((s) => s.aiImageError);
  const selectedPoint = useCityStore((s) => s.selectedPoint);
  const setShowAIModal = useCityStore((s) => s.setShowAIModal);

  return (
    <Dialog open={showAIModal} onOpenChange={setShowAIModal}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>AI Aerial View</DialogTitle>
          {selectedPoint && (
            <DialogDescription className="font-mono">
              Location ({Math.round(selectedPoint.x)}, {Math.round(selectedPoint.z)}) — DALL-E 3
            </DialogDescription>
          )}
        </DialogHeader>

        <div className="px-6 pb-6">
          {aiImageLoading && (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <Spinner size="lg" />
              <p className="text-sm text-slate-400 animate-pulse">
                Rendering aerial photograph...
              </p>
            </div>
          )}

          {aiImageError && !aiImageLoading && (
            <div className="rounded-xl bg-red-500/10 border border-red-500/20 p-5">
              <p className="text-sm font-bold text-red-400 mb-1">Generation failed</p>
              <p className="text-xs text-red-300/80">{aiImageError}</p>
            </div>
          )}

          {aiImageUrl && !aiImageLoading && (
            <img
              src={aiImageUrl}
              alt="AI-generated aerial view"
              className="w-full rounded-xl border border-surface-accent"
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
