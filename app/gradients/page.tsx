import type { Metadata } from 'next';
import { D } from '@/lib/site';
export const metadata: Metadata = { title: 'Gradients' };

export default function Gradients() {
  return (
    <>
      <span className="eyebrow">Foundations</span><h1>Gradients</h1>
      <p className="sub">{D.gradNote}</p>
      <h2>Styles</h2>
      <div className="shapes" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))' }}>{D.grad.map((t) => (
        <button key={t.name} className="card shape" data-copy={`var(--${t.name})`}><div className="d" style={{ borderRadius: 12, border: 0, height: 110, background: t.value }} /><b>{t.name}</b><span>{t.usage}</span></button>))}</div>
    </>
  );
}
