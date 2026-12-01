import { useEffect, useRef, useState } from 'react';
import { loadPortraitData } from '../../ascii-portrait/loadPortraitData';
import { startWallpaper } from '../../ascii-portrait/wallpaperEngine';

/**
 * Reusable interactive Living ASCII Portrait canvas component.
 */
export function AsciiPortraitCanvas({
  fullScreen = false,
  replaySignal = 0,
  className = '',
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const controllerRef = useRef(null);
  const hasAutoPlayedRef = useRef(false);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    let active = true;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return undefined;

    loadPortraitData()
      .then((data) => {
        if (!active || !canvasRef.current) return;
        const ctrl = startWallpaper(data, canvasRef.current, {
          container: fullScreen ? null : container,
          managePageBg: fullScreen,
          listenOnWindow: fullScreen,
          exposeGlobal: fullScreen,
        });
        controllerRef.current = ctrl;
        hasAutoPlayedRef.current = fullScreen;
        setStatus('ready');
      })
      .catch(() => {
        if (active) setStatus('error');
      });

    return () => {
      active = false;
      if (controllerRef.current) {
        controllerRef.current.destroy();
        controllerRef.current = null;
      }
    };
  }, [fullScreen]);

  useEffect(() => {
    if (fullScreen || status !== 'ready' || !containerRef.current) return undefined;
    const el = containerRef.current;
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting && !hasAutoPlayedRef.current) {
          hasAutoPlayedRef.current = true;
          controllerRef.current?.restart();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [fullScreen, status]);

  useEffect(() => {
    if (replaySignal > 0 && controllerRef.current) {
      controllerRef.current.restart();
    }
  }, [replaySignal]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        position: fullScreen ? 'fixed' : 'relative',
        inset: fullScreen ? 0 : undefined,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        backgroundColor: '#fcfcfa',
        touchAction: fullScreen ? 'none' : 'pan-y',
        userSelect: 'none',
      }}
    >
      <canvas
        ref={canvasRef}
        aria-label="Udaysai Setti Living ASCII Portrait"
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
          cursor: 'crosshair',
        }}
      />
      {status !== 'ready' && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: '12px',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: '#143d94',
            backgroundColor: '#fcfcfa',
          }}
        >
          {status === 'error' ? 'Unable to load ASCII portrait' : 'Initializing ASCII Portrait…'}
        </div>
      )}
    </div>
  );
}
