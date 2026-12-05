import type { Metadata } from 'next';
import { D } from '@/lib/site';
export const metadata: Metadata = { title: 'Spacing' };

export default function Spacing() {
  return (
    <>
      <span className="eyebrow">Foundations</span><h1>Spacing</h1>
      <p className="sub">A 4px scale from the Digits/Spacing variables. Click a step to copy it.</p>
      <h2>Scale <span className="chip">In Figma</span></h2>
      <div className="card ruler">{D.space.map((t) => (
        <div className="r" key={t.name} data-copy={`var(--${t.name})`}><span className="mono">{t.name}</span><span className="mono" style={{ color: 'var(--muted)' }}>{t.value}</span>
          <i style={{ width: Math.max(1, Math.min(100, parseInt(t.value) * 1.5)) + '%' }} /></div>))}</div>
      <h2>Where each step is used</h2>
      <div className="card tbl"><table><thead><tr><th>Token</th><th>Value</th><th>Use</th></tr></thead>
        <tbody>{D.space.filter((t) => t.usage.length > 20).map((t) => <tr key={t.name}><td className="mono">{t.name}</td><td className="mono">{t.value}</td><td>{t.usage.replace(/^Digits\/Spacing\/\d+\.\s*/, '')}</td></tr>)}</tbody></table></div>
    </>
  );
}
