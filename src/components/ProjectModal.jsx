import { useEffect } from 'react';
export default function ProjectModal({ project, projects, onClose, onNavigate }) {
  useEffect(() => { const key = (e) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', key); return () => window.removeEventListener('keydown', key); }, [onClose]);
  if (!project) return null;
  const index = projects.findIndex((item) => item.id === project.id);
  const next = () => onNavigate(projects[(index + 1) % projects.length]);
  const previous = () => onNavigate(projects[(index - 1 + projects.length) % projects.length]);
  return <div className="modal" role="dialog" aria-modal="true" aria-label={project.title}><button className="modal__close" onClick={onClose}>CLOSE <span>×</span></button><div className={`modal__art scene--${project.scene}`}>{project.image && <img className="modal__image" src={project.image} alt={project.title} />}<div className="scene-glow" style={{ '--c1': project.colors[0], '--c2': project.colors[1] }} /><div className="scene-object" /><div className="scene-line line-a" /><div className="scene-line line-b" /></div><div className="modal__content"><p className="kicker">{project.category} / {project.year}</p><h2>{project.title}</h2><p className="modal__description">{project.description}</p><div className="modal__details"><div><span>TOOLS</span><b>Blender 4.5<br />Adobe After Effects</b></div><div><span>TECHNIQUES</span><b>{project.techniques.join('\n')}</b></div><div><span>RENDER</span><b>{project.render}</b></div></div><div className="modal__nav"><button onClick={previous}>← PREVIOUS</button><button onClick={next}>NEXT PROJECT →</button></div></div></div>;
}
