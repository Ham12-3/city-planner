'use client';

import dynamic from 'next/dynamic';
import AppShell from '@/components/layout/AppShell';
import HeaderBar from '@/components/layout/HeaderBar';
import Sidebar from '@/components/sidebar/Sidebar';
import AIToolsPanel from '@/components/ai/AIToolsPanel';
import TrafficLegend from '@/components/ai/TrafficLegend';
import ThumbnailStrip from '@/components/ai/ThumbnailStrip';
import AIImageModal from '@/components/ai/AIImageModal';

const Viewport = dynamic(() => import('@/components/viewport/Viewport'), {
  ssr: false,
});

export default function Home() {
  return (
    <AppShell
      header={<HeaderBar />}
      sidebar={<Sidebar />}
      viewport={<Viewport />}
      aiPanel={<AIToolsPanel />}
      trafficLegend={<TrafficLegend />}
      thumbnails={<ThumbnailStrip />}
      modal={<AIImageModal />}
    />
  );
}
