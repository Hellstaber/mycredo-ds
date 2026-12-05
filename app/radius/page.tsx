import type { Metadata } from 'next';
import { D } from '@/lib/site';
export const metadata: Metadata = { title: 'Radius & elevation' };

export default function Radius() {
  return (
    <>
      <span className="eyebrow">Foundations</span><h1>Radius & elevation</h1>
      <p className="sub">Rounded, never sharp, and mostly flat: surfaces separate by colour first, shadow second.</p>
      <h2>Corners</h2>
      <div className="shapes">{D.radius.map((t) => <button key={t.name} className="card shape" data-copy={`var(--${t.name})`}><div className="d" style={{ borderRadius: t.value }} /><b>{t.name} · {t.value}</b><span>{t.usage}</span></button>)}</div>
      <h2>Shadows</h2>
      <div className="shapes">{D.shadow.map((t) => <button key={t.name} className="card shape" data-copy={`var(--${t.name})`}><div className="d" style={{ borderRadius: 12, background: 'var(--bg-additional)', border: 0, boxShadow: t.value }} /><b>{t.name}</b><span>{t.usage}</span></button>)}</div>
    </>
  );
}
