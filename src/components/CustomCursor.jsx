import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [cursor, setCursor] = useState({ x: -100, y: -100, active: false, view: false });
  useEffect(() => {
    const move = (event) => {
      const hovered = event.target.closest('a, button, .project-card');
      setCursor({ x: event.clientX, y: event.clientY, active: Boolean(hovered), view: Boolean(event.target.closest('.project-card')) });
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, []);
  return <div className={`cursor ${cursor.active ? 'cursor--active' : ''} ${cursor.view ? 'cursor--view' : ''}`} style={{ left: cursor.x, top: cursor.y }}><i />{cursor.view && <span>VIEW<br />PROJECT</span>}</div>;
}
