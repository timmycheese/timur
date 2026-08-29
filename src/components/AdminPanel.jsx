import { useEffect, useMemo, useRef, useState } from 'react';

const emptyImage = null;

export default function AdminPanel({ projects, onSave, onExit }) {
  const [selectedId, setSelectedId] = useState(projects[0]?.id);
  const [status, setStatus] = useState('');
  const inputRef = useRef(null);
  const selected = useMemo(() => projects.find((project) => project.id === selectedId) ?? projects[0], [projects, selectedId]);
  const [draft, setDraft] = useState(selected);

  useEffect(() => setDraft(selected), [selected]);
  if (!selected || !draft) return null;

  const update = (key, value) => setDraft((current) => ({ ...current, [key]: value }));
  const selectImage = (event) => {
    const [file] = event.target.files;
    if (!file) return;
    if (!file.type.startsWith('image/')) return setStatus('Lütfen JPG, PNG, WEBP veya başka bir görsel dosyası seçin.');
    if (file.size > 2 * 1024 * 1024) return setStatus('Görsel 2 MB’den küçük olmalı.');
    const reader = new FileReader();
    reader.onload = () => { update('image', reader.result); setStatus('Görsel hazır. Değişiklikleri kaydedin.'); };
    reader.readAsDataURL(file);
  };
  const save = () => { onSave(draft); setStatus('Proje tarayıcıya kaydedildi.'); };
  const removeImage = () => { update('image', emptyImage); setStatus('Görsel kaldırıldı. Değişiklikleri kaydedin.'); };

  return <main className="admin"><header className="admin__header"><button className="nav__logo" onClick={onExit}>TIM CHEESE <em>/ 3D</em></button><div><span>LOCAL STUDIO CMS</span><button className="admin__exit" onClick={onExit}>← PORTFOLYOYA DÖN</button></div></header><div className="admin__intro"><p className="kicker">STUDIO CONTROL ROOM / 2026</p><h1>PROJECT<br /><i>ARCHIVE.</i></h1><p>Görselleri ve proje metinlerini yönetin. Her şey bu tarayıcıda saklanır; sunucu veya hesap gerekmez.</p></div><section className="admin__workspace"><aside className="admin__list"><p>PROJECTS <small>{projects.length}</small></p>{projects.map((project, index) => <button key={project.id} className={project.id === selected.id ? 'admin__project active' : 'admin__project'} onClick={() => setSelectedId(project.id)}><span>{String(index + 1).padStart(2, '0')}</span><b>{project.title}</b><i>{project.image ? 'PHOTO ADDED' : project.category}</i></button>)}</aside><section className="admin__editor"><div className="admin__editor-title"><p className="kicker">EDITING / {selected.year}</p><h2>{draft.title}</h2></div><div className="admin__fields"><label>PROJECT TITLE<input value={draft.title} onChange={(event) => update('title', event.target.value)} /></label><label>CATEGORY<input value={draft.category} onChange={(event) => update('category', event.target.value)} /></label><label className="admin__full">SHORT DESCRIPTION<textarea rows="4" value={draft.description} onChange={(event) => update('description', event.target.value)} /></label></div><div className="admin__upload"><div className="admin__upload-preview">{draft.image ? <img src={draft.image} alt={`${draft.title} preview`} /> : <div className={`admin__placeholder scene--${draft.scene}`}><div className="scene-glow" style={{ '--c1': draft.colors[0], '--c2': draft.colors[1] }} /><div className="scene-object" /></div>}</div><div className="admin__upload-copy"><p className="kicker">COVER IMAGE</p><h3>{draft.image ? 'Görsel hazır.' : 'Bir proje görseli ekleyin.'}</h3><p>JPG, PNG veya WEBP · En fazla 2 MB<br />Eklenen görsel kartta ve proje detayında görünür.</p><div className="admin__upload-actions"><button onClick={() => inputRef.current?.click()}>FOTOĞRAF SEÇ <span>↑</span></button>{draft.image && <button className="admin__remove" onClick={removeImage}>KALDIR</button>}</div><input ref={inputRef} type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={selectImage} hidden /></div></div><div className="admin__save"><p aria-live="polite">{status}</p><button onClick={save}>DEĞİŞİKLİKLERİ KAYDET <span>↗</span></button></div></section></section></main>;
}
