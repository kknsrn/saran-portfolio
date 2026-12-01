import { useEffect, useRef } from 'react';

// Aurora blobs + grid + a spotlight that follows the cursor
export default function Background() {
  const spot = useRef(null);
  useEffect(() => {
    const move = (e) => {
      if (spot.current) spot.current.style.transform = `translate(${e.clientX - 300}px, ${e.clientY - 300}px)`;
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);
  return (
    <div className="bg" aria-hidden="true">
      <div className="bg-grid" />
      <div className="blob b1" />
      <div className="blob b2" />
      <div className="blob b3" />
      <div className="spotlight" ref={spot} />
      <div className="noise" />
    </div>
  );
}
