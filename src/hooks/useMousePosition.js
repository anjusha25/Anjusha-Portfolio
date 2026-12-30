import { useEffect, useState } from 'react';

export function useMousePosition() {
  const [position, setPosition] = useState({ x: 0, y: 0, normalizedX: 0, normalizedY: 0 });

  useEffect(() => {
    let frameId = null;
    const handleMove = (event) => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(() => {
        const w = window.innerWidth || 1;
        const h = window.innerHeight || 1;
        setPosition({
          x: event.clientX,
          y: event.clientY,
          normalizedX: (event.clientX / w) * 2 - 1,
          normalizedY: (event.clientY / h) * 2 - 1,
        });
        frameId = null;
      });
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handleMove);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return position;
}
