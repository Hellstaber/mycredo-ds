'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import DEMOS from '@/lib/demos';
import { COMPS, HIG, HIGU, slug, pretty } from '@/lib/site';
import Pill from './Pill';
import NavIcon from './NavIcon';
import { useTheme } from './Shell';

const rules = (c) => c.b.flatMap((p) => p.split(/(?<=[.;])\s+(?=[A-Z<])/)).filter((x) => x.replace(/<[^>]+>/g, '').trim().length > 3);
const Html = ({ as: T = 'span', html, ...p }) => <T {...p} dangerouslySetInnerHTML={{ __html: html }} />;

export default function ComponentView({ slug: s }) {
  const c = COMPS.find((x) => slug(x.n) === s);
  const i = COMPS.indexOf(c), prev = COMPS[i - 1], next = COMPS[i + 1];
  const theme = useTheme();
  const [tab, setTab] = useState('preview');
  const [pt, setPt] = useState(theme);
  const [pw, setPw] = useState('fill');
  useEffect(() => setPt(theme), [theme]);
  const Demo = DEMOS[c.n];
  const R = rules(c), H = HIG[c.n];
  return (
    <>
      <div className="chead">
        <div><span className="eyebrow">{c.g}</span><h1>{pretty(c.n)}</h1><Html as="p" className="sub" html={c.s} /></div>
        <div className="acts"><button className="btn" data-copy={`import MyCredo from '@/lib/mycredo';\nconst { ${c.n} } = MyCredo;`}>Copy import</button></div>
      </div>
      <div className="ptabs" role="tablist">
        {[['preview', 'Preview'], ['props', 'Props', c.p.length], ['code', 'Code']].map(([k, l, n]) => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}>{l}{n != null && <span className="n">{n}</span>}</button>))}
      </div>
      {tab === 'preview' && <>
        <div className="card stagebox">
          <div className="tb"><span className="lbl">Live preview</span>
            <div className="seg" role="group" aria-label="Width">
              <button aria-pressed={pw === 'phone'} onClick={() => setPw('phone')}>390</button>
              <button aria-pressed={pw === 'fill'} onClick={() => setPw('fill')}>Fill</button></div>
            <div className="seg" role="group" aria-label="Preview theme">
              <button aria-pressed={pt === 'light'} onClick={() => setPt('light')} aria-label="Light"><NavIcon name="sun" size={13} /></button>
              <button aria-pressed={pt === 'dark'} onClick={() => setPt('dark')} aria-label="Dark"><NavIcon name="moon" size={13} /></button></div>
          </div>
          <div className={'pv demo' + (pw === 'phone' ? ' phone' : '')} data-theme={pt}><div>{Demo && <Demo key={c.n} />}</div></div>
        </div>
        {R.length > 0 && <><h2>Guidelines</h2><ul className="rules">{R.map((r, k) => <li key={k}><Html html={r} /></li>)}</ul></>}
        {H && <>
          <h2>iOS reference <span className="chip">Apple HIG</span></h2>
          <p className="lead">What Apple’s Human Interface Guidelines ask of this kind of control, and how {pretty(c.n)} measures up.</p>
          <div className="card hig">
            <div className="hh"><b>{H[1]}</b><a href={HIGU + H[0]} target="_blank" rel="noopener noreferrer">Read in HIG ↗</a></div>
            <ul>{H[2].map((x) => <li key={x}>{x}</li>)}</ul>
            {H[3].length > 0 && <div className="chk">{H[3].map(([k, t]) => <div key={t}><Pill k={k}>{k === 'pass' ? 'Meets' : k === 'warn' ? 'Check' : 'Fix'}</Pill><span>{t}</span></div>)}</div>}
          </div>
        </>}
        <h2>At a glance</h2>
        <div className="kv"><div><span>Category</span><b>{c.g}</b></div><div><span>Props</span><b>{c.p.length || 'None'}</b></div><div><span>Figma source</span><b>{(c.f || 'MyCredo library').split(/[.—]/)[0].slice(0, 40)}</b></div></div>
      </>}
      {tab === 'props' && (c.p.length ? (
        <div className="card tbl"><table><thead><tr><th>Prop</th><th>Values</th></tr></thead>
          <tbody>{c.p.map((r) => <tr key={r[0]}><Html as="td" className="mono" html={r[0]} /><td>{r[1] ? <Html html={r[1]} /> : <span style={{ color: 'var(--faint)' }}>—</span>}</td></tr>)}</tbody></table></div>
      ) : <p className="lead">This component takes no props.</p>)}
      {tab === 'code' && <>
        <div className="card"><div className="codehead">{c.n}.jsx<button className="btn" data-copy={c.code}>Copy</button></div>
          <pre className="code">{c.code.replace(/^\s+/gm, (m) => m.replace(/ {4}/, ''))}</pre></div>
        <p className="lead" style={{ marginTop: 14 }}>Import the bundle from <code>lib/mycredo.js</code> and its styles from <code>app/mycredo.css</code>, then use <code>MyCredo.{c.n}</code>.</p>
      </>}
      <nav className="pager">
        {prev ? <Link href={`/components/${slug(prev.n)}/`}>← Previous<b>{pretty(prev.n)}</b></Link> : <span />}
        {next && <Link href={`/components/${slug(next.n)}/`}>Next →<b>{pretty(next.n)}</b></Link>}
      </nav>
    </>
  );
}
