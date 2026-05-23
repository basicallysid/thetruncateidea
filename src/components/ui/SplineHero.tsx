import { useEffect, useRef, useState } from 'react';
import { Application } from '@splinetool/runtime';
import { Loader2 } from 'lucide-react';

export default function SplineHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768);
  }, []);

  useEffect(() => {
    let active = true;
    let splineApp: any = null;

    const initSpline = async () => {
      if (!canvasRef.current || isMobile) return;
      try {
        splineApp = new Application(canvasRef.current);
        await splineApp.load('/scene.splinecode');
        // Lock camera position — prevent scroll/drag from moving the bot
        if (splineApp.setZoom) splineApp.setZoom(1);
        if (splineApp.setSize) splineApp.setSize(400, 400);
        if (active) setIsLoading(false);
      } catch (err) {
        console.error('Spline load error:', err);
        if (active) { setHasError(true); setIsLoading(false); }
      }
    };

    if (!isMobile) initSpline();
    return () => {
      active = false;
      if (splineApp && typeof splineApp.dispose === 'function') {
        try { splineApp.dispose(); } catch (e) { /* noop */ }
      }
    };
  }, [isMobile]);

  if (isMobile) {
    return (
      <div className="w-full h-full relative overflow-hidden bg-gradient-to-br from-fern/5 to-sand-light rounded-[28px] flex items-center justify-center">
        <div className="text-center p-8">
          <div className="w-24 h-24 mx-auto mb-4 rounded-2xl bg-fern/10 border border-fern/20 flex items-center justify-center">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#5A7B55" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
          </div>
          <p className="text-walnut-dark font-bold text-lg tracking-tight">AI Pipeline Engine</p>
          <p className="text-walnut/50 text-sm font-medium mt-1 max-w-xs mx-auto">Fully managed outbound that runs on our end — you just close.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative overflow-hidden">
      {/* Loading shimmer */}
      {isLoading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-sand-light/80 z-20 pointer-events-none">
          <div className="relative flex items-center justify-center mb-4">
            <div className="w-16 h-16 rounded-full border-2 border-fern/20 absolute animate-[pulse-ring_2s_ease-out_infinite]" />
            <div className="w-12 h-12 rounded-full border-2 border-fern/30 absolute animate-[pulse-ring_2s_ease-out_0.5s_infinite]" />
            <Loader2 className="w-6 h-6 text-fern animate-spin relative z-10" />
          </div>
          <span className="text-xs font-bold text-walnut/50 tracking-[0.2em] uppercase font-mono">
            Initializing 3D Engine...
          </span>
        </div>
      )}

      {/* Error fallback */}
      {hasError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-sand-light/90 z-20 p-8 pointer-events-none">
          <div className="w-16 h-16 rounded-2xl bg-sand border border-sand-dark/30 flex items-center justify-center mb-4">
            <span className="text-2xl">🌿</span>
          </div>
          <p className="text-walnut font-bold tracking-tight text-lg mb-2">3D Engine Offline</p>
          <p className="text-sm text-walnut/50 max-w-xs text-center font-medium">
            Unable to load 3D scene. Please check your connection and try reloading.
          </p>
        </div>
      )}

      <canvas
        ref={canvasRef}
        id="canvas3d"
        className="w-full h-full absolute inset-0 block touch-none outline-none select-none transition-opacity duration-1000 z-10 pointer-events-none lg:scale-[1.1] lg:translate-x-[12%]"
        style={{ opacity: isLoading ? 0 : 1 }}
      />
    </div>
  );
}
