import { useEffect, useRef, useState } from 'react';
import { Application } from '@splinetool/runtime';
import { Loader2 } from 'lucide-react';

export default function SplineHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let active = true;
    let splineApp: any = null;

    const initSpline = async () => {
      if (!canvasRef.current) return;
      try {
        splineApp = new Application(canvasRef.current);
        await splineApp.load('/scene.splinecode');
        if (active) setIsLoading(false);
      } catch (err) {
        console.error('Spline load error:', err);
        if (active) { setHasError(true); setIsLoading(false); }
      }
    };

    initSpline();
    return () => {
      active = false;
      if (splineApp && typeof splineApp.dispose === 'function') {
        try { splineApp.dispose(); } catch (e) { /* noop */ }
      }
    };
  }, []);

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
        className="w-full h-full absolute inset-0 block touch-none outline-none select-none transition-opacity duration-1000 cursor-grab active:cursor-grabbing z-10 pointer-events-auto scale-[1.15] translate-x-[18%]"
        style={{ opacity: isLoading ? 0 : 1 }}
      />
    </div>
  );
}
