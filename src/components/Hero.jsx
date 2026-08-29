import { useEffect, useRef } from 'react';

export default function Hero() {
  const heroRef = useRef(null);
  useEffect(() => {
    const hero = heroRef.current;
    const move = (event) => {
      const rect = hero.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      hero.style.setProperty('--mx', x.toFixed(3)); hero.style.setProperty('--my', y.toFixed(3));
    };
    hero.addEventListener('pointermove', move);
    return () => hero.removeEventListener('pointermove', move);
  }, []);
  return <section ref={heroRef} className="hero" id="top"><div className="hero__grid" /><div className="hero__halo" /><div className="hero__object"><div className="object__orb" /><div className="object__ring object__ring--one" /><div className="object__ring object__ring--two" /><div className="object__axis" /></div><p className="hero__index">01 — 06</p><div className="hero__copy"><p className="kicker">SELECTED 3D WORKS <span>✦</span> 2024—26</p><h1>BLENDER<br /><i>PROJECTS</i></h1><p className="hero__intro">Exploring worlds through 3D, light, form and imagination.</p><a className="circle-link" href="#work">SCROLL TO EXPLORE <b>↓</b></a></div><p className="hero__side">BASED IN ISTANBUL <span /> AVAILABLE WORLDWIDE</p></section>;
}
