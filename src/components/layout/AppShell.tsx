'use client';

interface AppShellProps {
  header: React.ReactNode;
  sidebar: React.ReactNode;
  viewport: React.ReactNode;
  aiPanel: React.ReactNode;
  trafficLegend?: React.ReactNode;
  thumbnails: React.ReactNode;
  modal: React.ReactNode;
}

export default function AppShell({
  header,
  sidebar,
  viewport,
  aiPanel,
  trafficLegend,
  thumbnails,
  modal,
}: AppShellProps) {
  return (
    <div className="h-screen w-screen overflow-hidden bg-bg-dark flex flex-col">
      {/* Top header */}
      {header}

      {/* Main content */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Left sidebar */}
        {sidebar}

        {/* Center viewport */}
        <main className="flex-1 relative bg-black overflow-hidden flex flex-col">
          {/* 3D Canvas */}
          <div className="absolute inset-0 z-0">
            {viewport}
            {/* Grid pattern overlay */}
            <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
            {/* Bottom gradient fade */}
            <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-transparent to-transparent opacity-90 pointer-events-none" />
          </div>

          {/* Floating traffic legend — top left */}
          {trafficLegend}

          {/* Floating AI panel — top right */}
          {aiPanel}

          {/* Bottom strip — stats + thumbnails */}
          {thumbnails}
        </main>
      </div>

      {/* Modal overlay */}
      {modal}
    </div>
  );
}
