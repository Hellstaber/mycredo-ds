'use client';
import M, { type IconName } from '@/lib/mycredo';

const SIZES: [name: string, size: number, use: string][] = [
  ['content', 24, 'Free-standing icons, list slots, empty states'],
  ['inline', 20, 'Inside buttons, inputs and bars'],
  ['badge', 16, 'Large badges and status pills'],
  ['small', 12, 'Small badges, card stars'],
];
const SAMPLE: IconName[] = ['transfer', 'card', 'lock'];

export default function IconsView() {
  return (
    <>
      <span className="eyebrow">Foundations</span><h1>Icons</h1>
      <p className="sub">MyCredo’s custom filled set, used by name: <code>{'<Icon name="close" />'}</code></p>
      <h2>Sizes</h2>
      <div className="isz">{SIZES.map(([n, s, u]) => (
        <div className="card" key={n}><div className="ic">{SAMPLE.map((i) => <M.Icon key={i} name={i} size={s} />)}</div><b>{n} · {s}px</b><span>{u}</span></div>))}</div>
      <h2>Library <span className="n">{M.Icon.names.length} in code</span></h2>
      <p className="lead">Click to copy a name. The remaining Figma icons are listed in the changelog.</p>
      <div className="icons">{M.Icon.names.map((n) => <button key={n} data-copy={n}><M.Icon name={n} size={24} />{n}</button>)}</div>
    </>
  );
}
