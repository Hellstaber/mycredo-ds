'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import DEMOS from '@/lib/demos';
import { COMPS, HIG, HIGU, slug, pretty, type Comp, type Theme } from '@/lib/site';
import Pill from './Pill';
import Md from './Md';
import NavIcon from './NavIcon';
import { useTheme } from './Shell';

type Tab = 'preview' | 'props' | 'code';
type Width = 'phone' | 'fill';

const TABS: [Tab, string][] = [['preview', 'Preview'], ['props', 'Props'], ['code', 'Code']];

/** Splits a component's notes into short, single-sentence guidelines. */
const rules = (c: Comp) => c.b.flatMap((p) => p.split(/(?<=[.;])\s+(?=[A-Z`])/)).filter((x) => x.trim().length > 3);

export default function ComponentView({ comp: c }: { comp: Comp }) {
  // `comp` arrives serialized from the server, so match by name rather than by reference.
  const i = COMPS.findIndex((x) => x.n === c.n), prev = COMPS[i - 1], next = COMPS[i + 1];
  const theme = useTheme();
  const [tab, setTab] = useState<Tab>('preview');
  const [pt, setPt] = useState<Theme>(theme);
  const [pw, setPw] = useState<Width>('fill');
  useEffect(() => setPt(theme), [theme]);
  const Demo = DEMOS[c.n];
  const R = rules(c), H = HIG[c.n];

  return (
    <>
      <div className="chead">
        <div><span className="eyebrow">{c.g}</span><h1>{pretty(c.n)}</h1><p className="sub"><Md text={c.s} /></p></div>
        <div className="acts"><button className="btn" data-copy={`import MyCredo from '@/lib/mycredo';\nconst { ${c.n} } = MyCredo;`}>Copy import</button></div>
      </div>

      <div className="ptabs" role="tablist">
        {TABS.map(([k, l]) => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}>
            {l}{k === 'props' && <span className="n">{c.p.length}</span>}
          </button>
        ))}
      </div>

      {tab === 'preview' && <>
        <div className="card stagebox">
          <div className="tb"><span className="lbl">Live preview</span>
            <div className="seg" role="group" aria-label="Width">
              <button aria-pressed={pw === 'phone'} onClick={() => setPw('phone')}>390</button>
              <button aria-pressed={pw === 'fill'} onClick={() => setPw('fill')}>Fill</button>
            </div>
            <div className="seg" role="group" aria-label="Preview theme">
              <button aria-pressed={pt === 'light'} onClick={() => setPt('light')} aria-label="Light"><NavIcon name="sun" size={13} /></button>
              <button aria-pressed={pt === 'dark'} onClick={() => setPt('dark')} aria-label="Dark"><NavIcon name="moon" size={13} /></button>
            </div>
          </div>
          <div className={'pv demo' + (pw === 'phone' ? ' phone' : '')} data-theme={pt}><div>{Demo && <Demo key={c.n} />}</div></div>
        </div>

        {R.length > 0 && <>
          <h2>Guidelines</h2>
          <ul className="rules">{R.map((r, k) => <li key={k}><span><Md text={r} /></span></li>)}</ul>
        </>}

        {H && <>
          <h2>iOS reference <span className="chip">Apple HIG</span></h2>
          <p className="lead">What Apple’s Human Interface Guidelines ask of this kind of control, and how {pretty(c.n)} measures up.</p>
          <div className="card hig">
            <div className="hh"><b>{H[1]}</b><a href={HIGU + H[0]} target="_blank" rel="noopener noreferrer">Read in HIG ↗</a></div>
            <ul>{H[2].map((x) => <li key={x}>{x}</li>)}</ul>
            {H[3].length > 0 && <div className="chk">{H[3].map(([k, t]) => (
              <div key={t}><Pill k={k}>{k === 'pass' ? 'Meets' : k === 'warn' ? 'Check' : 'Fix'}</Pill><span>{t}</span></div>))}</div>}
          </div>
        </>}

        <h2>At a glance</h2>
        <div className="kv">
          <div><span>Category</span><b>{c.g}</b></div>
          <div><span>Props</span><b>{c.p.length || 'None'}</b></div>
          <div><span>Figma source</span><b>{(c.f || 'MyCredo library').split(/[.—]/)[0].slice(0, 40)}</b></div>
        </div>
      </>}

      {tab === 'props' && (c.p.length ? (
        <div className="card tbl"><table>
          <thead><tr><th>Prop</th><th>Values</th></tr></thead>
          <tbody>{c.p.map(([name, values]) => (
            <tr key={name}><td className="mono"><Md text={name} /></td><td>{values ? <Md text={values} /> : <span style={{ color: 'var(--faint)' }}>—</span>}</td></tr>))}</tbody>
        </table></div>
      ) : <p className="lead">This component takes no props.</p>)}

      {tab === 'code' && <>
        <div className="card">
          <div className="codehead">{c.n}.tsx<button className="btn" data-copy={c.code}>Copy</button></div>
          <pre className="code">{c.code.replace(/^\s+/gm, (m) => m.replace(/ {4}/, ''))}</pre>
        </div>
        <p className="lead" style={{ marginTop: 14 }}>Import the components from <code>lib/mycredo</code> and their styles from <code>app/mycredo.css</code>, then use <code>MyCredo.{c.n}</code>.</p>
      </>}

      <nav className="pager">
        {prev ? <Link href={`/components/${slug(prev.n)}/`}>← Previous<b>{pretty(prev.n)}</b></Link> : <span />}
        {next && <Link href={`/components/${slug(next.n)}/`}>Next →<b>{pretty(next.n)}</b></Link>}
      </nav>
    </>
  );
}
