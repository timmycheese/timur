import { useRef } from 'react';

export default function ProjectCard({ project, number, onOpen }) {
  const card = useRef(null);
  const tilt = (event) => {
    const rect = card.current.getBoundingClientRect();
    card.current.style.setProperty('--rx', `${((event.clientY - rect.top) / rect.height - .5) * -8}deg`);
    card.current.style.setProperty('--ry', `${((event.clientX - rect.left) / rect.width - .5) * 8}deg`);
    card.current.style.setProperty('--px', `${((event.clientX - rect.left) / rect.width) * 100}%`);
    card.current.style.setProperty('--py', `${((event.clientY - rect.top) / rect.height) * 100}%`);
  };
  const reset = () => { card.current.style.setProperty('--rx', '0deg'); card.current.style.setProperty('--ry', '0deg'); };
  return <article ref={card} className={`project-card scene--${project.scene}`} onPointerMove={tilt} onPointerLeave={reset} onClick={() => onOpen(project)} tabIndex="0" role="button" onKeyDown={(event) => event.key === 'Enter' && onOpen(project)}>
    <div className="card__visual">{project.image && <img className="project-image" src={project.image} alt="" />}<div className="scene-glow" style={{ '--c1': project.colors[0], '--c2': project.colors[1] }} /><div className="scene-object" /><div className="scene-line line-a" /><div className="scene-line line-b" /><div className="card__grain" /><div className="card__view">VIEW PROJECT <span>↗</span></div></div>
    <div className="card__meta"><span>{String(number).padStart(2, '0')} / {project.category}</span><span>{project.year}</span></div><h3>{project.title}</h3><p>{project.techniques.join(' · ')}</p>
  </article>;
}
