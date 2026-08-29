import { useEffect, useState } from 'react';

export default function LoadingScreen({ onFinish }) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const duration = 5000;
    let frame;
    const tick = (now) => {
      const value = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(value);
      if (value < 100) frame = requestAnimationFrame(tick);
      else window.setTimeout(onFinish, 420);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onFinish]);
  return <div className={`loader ${progress === 100 ? 'loader--done' : ''}`} aria-label="Loading portfolio">
    <div className="loader__noise" />
    <p className="loader__eyebrow">DIGITAL ARTIST / 2026</p>
    <h1 className="loader__name"><span>tim</span> cheese</h1>
    <div className="loader__progress"><i style={{ transform: `scaleX(${progress / 100})` }} /></div>
    <div className="loader__footer"><span>LOADING EXPERIENCE</span><strong>{String(progress).padStart(3, '0')}%</strong></div>
  </div>;
}
