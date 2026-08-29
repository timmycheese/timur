import { useEffect, useState } from 'react';
import turkishFlag from '../assets/turkish-flag.png';

const isVictoryDayPeriod = () => {
  const today = new Date();
  return today.getMonth() === 7 && (today.getDate() === 29 || today.getDate() === 30);
};

export default function VictoryDayNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!isVictoryDayPeriod()) return undefined;
    const showTimer = window.setTimeout(() => setVisible(true), 5000);
    const hideTimer = window.setTimeout(() => setVisible(false), 20000);
    return () => { window.clearTimeout(showTimer); window.clearTimeout(hideTimer); };
  }, []);

  if (!visible) return null;

  return <section className="victory-notice" role="dialog" aria-modal="true" aria-labelledby="victory-notice-title"><div className="victory-notice__card"><button className="victory-notice__close" type="button" onClick={() => setVisible(false)} aria-label="Kutlama bildirimini kapat">×</button><img className="victory-notice__flag" src={turkishFlag} alt="Türk bayrağı" /><p className="kicker">30 AĞUSTOS / 2026</p><h2 id="victory-notice-title">30 Ağustos Zafer Bayramı<br /><i>kutlu olsun.</i></h2><p className="victory-notice__from">Kutlayan: <strong>timcheese</strong></p></div></section>;
}
