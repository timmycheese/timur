export default function Navbar({ onAdmin }) {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  return <nav className="nav"><button className="nav__logo" onClick={() => scrollTo('top')} aria-label="Back to top">TIM CHEESE <em>/ 3D</em></button><div className="nav__links"><button onClick={() => scrollTo('work')}>WORK</button><button onClick={() => scrollTo('about')}>ABOUT</button><button onClick={() => scrollTo('contact')}>CONTACT</button><button className="nav__admin" onClick={onAdmin}>STUDIO ↗</button></div></nav>;
}
