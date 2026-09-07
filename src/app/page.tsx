'use client';

import dynamic from 'next/dynamic';
import Overlay from '@/components/ui/Overlay';

const Scene = dynamic(() => import('@/components/canvas/Scene'), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 w-full h-full bg-slate-950 flex items-center justify-center text-slate-400 font-mono text-sm">
      Initializing 3D Engine...
    </div>
  ),
});

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-slate-950">
      <Scene />
      <Overlay />
    </main>
  );
}
