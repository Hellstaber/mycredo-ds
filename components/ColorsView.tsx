'use client';
import { D, val, lum, ratio, surf, type Color, type Theme } from '@/lib/site';
import { useTheme } from './Shell';

const RAMPS: [title: string, prefix: string, note: string][] = [
  ['Primary', 'primary', 'Brand orange'], ['Secondary', 'secondary', 'Brand blue: links, selection'],
  ['Positive', 'positive', 'Success, income'], ['Informative', 'informative', 'Info'], ['Notice', 'notice', 'Warnings'],
  ['Negative', 'negative', 'Errors, destructive'], ['Gray', 'gray', 'Neutrals, flip in dark'], ['Alpha', 'alpha', 'Overlays'],
];

const ink = (hex: string, t: Theme) => (lum(hex, t) > 0.55 ? '#111' : '#fff');

function Strip({ list, t, raw = false, h }: { list: Color[]; t: Theme; raw?: boolean; h?: number }) {
  return (
    <div className="strip" style={h ? { height: h } : undefined}>
      {list.map((c) => {
        const v = raw ? (c.v as string) : val(c, t);
        return (
          <button key={c.n} data-copy={`var(--${c.n})`} style={{ background: raw ? v : `var(--${c.n})`, color: ink(v, t) }}>
            <span>{v}</span><b>{c.n.split('-').pop()}</b>
          </button>
        );
      })}
    </div>
  );
}

export default function ColorsView() {
  const t = useTheme();
  const roles = D.colors.filter((c) => /^(bg-|white|black)/.test(c.n));
  const prim = D.colors.filter((c) => c.n.startsWith('p-'));
  const fams = [...new Set(prim.map((c) => c.n.split('-')[1]))];
  return (
    <>
      <span className="eyebrow">Foundations</span><h1>Colors</h1>
      <p className="sub">From the Figma Theme collection. Ramps follow the theme; hover a step to see its value, click to copy the variable. The note on each ramp says which steps reach 4.5:1 on the surface, the HIG minimum for text up to 17pt.</p>
      <h2>Ramps <span className="n">showing {t}</span></h2>
      {RAMPS.map(([n, p, d]) => {
        const l = D.colors.filter((c) => c.n.startsWith(p + '-'));
        const ok = l.find((c) => ratio(val(c, t), surf(t)) >= 4.5);
        return (
          <div className="ramp" key={p}>
            <div className="rh"><b>{n}</b><em>{d}</em><span className="safe">{ok ? 'Text on surface from ' + ok.n.split('-').pop() : 'Not for text on surface'}</span></div>
            <Strip list={l} t={t} />
          </div>
        );
      })}
      <h2>Surface roles</h2>
      <p className="lead">Each card shows the light value on the left and the dark value on the right.</p>
      <div className="rolegrid">
        {roles.map((c) => {
          const a = val(c, 'light'), b = val(c, 'dark');
          return (
            <button key={c.n} className="role" data-copy={`var(--${c.n})`}>
              <div className="sq"><i style={{ background: a, color: ink(a, t) }}>{a}</i><i style={{ background: b, color: ink(b, t) }}>{b}</i></div>
              <div className="t"><b>{c.n}</b><span>{c.u}</span></div>
            </button>
          );
        })}
      </div>
      <h2>Primitives</h2>
      <p className="lead">Raw values for reference. Build with ramps and roles.</p>
      {fams.map((f) => (
        <div className="ramp" key={f}>
          <div className="rh"><b>{f[0].toUpperCase() + f.slice(1)}</b></div>
          <Strip list={prim.filter((c) => c.n.split('-')[1] === f).slice(0, 12)} t={t} raw h={56} />
        </div>
      ))}
    </>
  );
}
