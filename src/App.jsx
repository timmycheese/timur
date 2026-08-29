import { useCallback, useEffect, useState } from 'react';
import { projects as defaultProjects } from './data/projects';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectGallery from './components/ProjectGallery';
import ProjectModal from './components/ProjectModal';
import About from './components/About';
import Contact from './components/Contact';
import AdminPanel from './components/AdminPanel';
import AdminLogin from './components/AdminLogin';
import VictoryDayNotice from './components/VictoryDayNotice';

const STORAGE_KEY = 'tim-cheese-project-archive';
const readProjects = () => {
  try { const saved = localStorage.getItem(STORAGE_KEY); return saved ? JSON.parse(saved) : defaultProjects; }
  catch { return defaultProjects; }
};

export default function App() {
  const [loaded, setLoaded] = useState(false); const [activeProject, setActiveProject] = useState(null); const [projects, setProjects] = useState(readProjects); const [admin, setAdmin] = useState(() => window.location.hash === '#admin'); const [adminAuthenticated, setAdminAuthenticated] = useState(false);
  const finishLoading = useCallback(() => setLoaded(true), []);
  useEffect(() => { const sync = () => { const isAdmin = window.location.hash === '#admin'; setAdmin(isAdmin); if (!isAdmin) setAdminAuthenticated(false); }; window.addEventListener('hashchange', sync); return () => window.removeEventListener('hashchange', sync); }, []);
  const saveProject = (updated) => { const next = projects.map((project) => project.id === updated.id ? updated : project); setProjects(next); localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); };
  const openAdmin = () => { window.location.hash = 'admin'; };
  const closeAdmin = () => { setAdminAuthenticated(false); window.location.hash = 'top'; };
  return <>{!admin && <CustomCursor />}{!loaded && <LoadingScreen onFinish={finishLoading} />}{loaded && admin ? (adminAuthenticated ? <><AdminPanel projects={projects} onSave={saveProject} onExit={closeAdmin} /><VictoryDayNotice /></> : <AdminLogin onAuthenticate={() => setAdminAuthenticated(true)} onExit={closeAdmin} />) : <main className={loaded ? 'site site--visible' : 'site'}><Navbar onAdmin={openAdmin} /><Hero /><ProjectGallery projects={projects} onOpen={setActiveProject} /><About /><Contact /></main>}<ProjectModal project={activeProject} projects={projects} onClose={() => setActiveProject(null)} onNavigate={setActiveProject} /></>;
}
