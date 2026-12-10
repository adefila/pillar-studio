import { useEffect, useRef } from 'react';
import { glassImage } from '../../scripts/glass';

// Photo drawn as reeded glass (same effect as the hero). Pass `host` to react to a larger area.
// `tint` colours the photo: it is turned monochrome and multiplied onto the tint, so it blends with the card.
export default function GlassPhoto({ src, label = '', className = '', tint }: { src: string; label?: string; className?: string; tint?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (ref.current) glassImage(ref.current);
  }, []);
  const canvas = (
    <canvas
      ref={ref}
      className={className}
      data-glass={src}
      role={label ? 'img' : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      style={{
        display: 'block',
        width: '100%',
        height: '100%',
        ...(tint ? { mixBlendMode: 'multiply', filter: 'grayscale(1) contrast(1.1) brightness(1.35)' } : {}),
      }}
    />
  );
  return tint ? <div style={{ width: '100%', height: '100%', background: tint, isolation: 'isolate' }}>{canvas}</div> : canvas;
}
