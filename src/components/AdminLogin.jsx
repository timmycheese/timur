import { useState } from 'react';

export default function AdminLogin({ onAuthenticate, onExit }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const submit = (event) => {
    event.preventDefault();
    if (password === 'Timcheese20') return onAuthenticate();
    setError('Şifre doğru değil. Lütfen tekrar deneyin.');
    setPassword('');
  };

  return <main className="admin-login"><button className="nav__logo admin-login__logo" onClick={onExit}>TIM CHEESE <em>/ 3D</em></button><form className="admin-login__card" onSubmit={submit}><p className="kicker">STUDIO ACCESS / 2026</p><h1>STUDIO<br /><i>LOGIN.</i></h1><p>Studio'ya erişmek için şifrenizi girin.</p><label>ŞİFRENİZ<input type="password" placeholder="Şifrenizi girin" value={password} onChange={(event) => { setPassword(event.target.value); setError(''); }} autoFocus autoComplete="current-password" aria-describedby="studio-login-error" /></label>{error && <p id="studio-login-error" className="admin-login__error" role="alert">{error}</p>}<div className="admin-login__actions"><button type="button" onClick={onExit}>← PORTFOLYOYA DÖN</button><button type="submit">GİRİŞ YAP <span>↗</span></button></div></form></main>;
}
