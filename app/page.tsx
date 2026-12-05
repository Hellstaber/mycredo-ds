import Link from 'next/link';
import { D, GROUPS, COMPS, BLURB, slug, pretty, strip } from '@/lib/site';
import NavIcon from '@/components/NavIcon';
import { DSIcon } from '@/components/DS';
import type { CSSProperties, ReactNode } from 'react';

const ILL: Record<string, ReactNode> = {
  Actions: <div className="k"><span className="pill g" /><span className="pill" /><span className="pill" style={{ width: 64, background: 'none', borderStyle: 'dashed' }} /></div>,
  Inputs: <div className="fld"><i className="on" /><i /></div>,
  Selection: <div className="k" style={{ gap: 14 }}><span className="sw on" /><span className="cb on" /><span className="rd on" /><span className="sw" /></div>,
  Feedback: <div className="k" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>{['positive', 'notice', 'negative'].map((t) => <span key={t} className="bdg" style={{ '--d': `var(--${t}-500)` } as CSSProperties} />)}</div>,
  Navigation: <div className="nb"><i className="on" /><i /><i /><i /><i /></div>,
  'Lists & data': <div className="ls"><i /><i /><i /></div>,
  'Banking blocks': <div className="k" style={{ gap: 12 }}><div className="bk"><i /><b /><s /></div><div className="bk" style={{ width: 140, opacity: 0.6 }}><i /><b style={{ width: 70 }} /><s style={{ width: 90 }} /></div></div>,
};
const sw = (v: string) => <i style={{ width: 12, height: 12, borderRadius: 4, background: `var(--${v}-500)` }} />;
const FOUNDS: [href: string, title: string, text: string, icon: ReactNode][] = [
  ['colors', 'Colors', 'Blue and orange ramps, roles for both themes', <span style={{ display: 'grid', gridTemplateColumns: 'repeat(2,12px)', gap: 4 }}>{sw('secondary')}{sw('primary')}{sw('positive')}{sw('notice')}</span>],
  ['typography', 'Typography', 'Helvetica Neue with Noto Sans Georgian', <span style={{ font: '600 19px var(--ui)', letterSpacing: '-.02em' }}>Aa</span>],
  ['icons', 'Icons', 'Filled set at 24, 20, 16 and 12', <DSIcon name="credo-logo" size={24} />],
  ['spacing', 'Spacing', '4px steps, 24px screen margins', <NavIcon name="space" size={22} />],
  ['radius', 'Radius & elevation', '16 for surfaces, pills for controls', <NavIcon name="radius" size={22} />],
  ['gradients', 'Gradients', 'Brand surfaces and primary buttons', <i style={{ width: 26, height: 26, borderRadius: '50%', background: 'var(--gradient-1)' }} />],
];

export default function Overview() {
  const start = ['Button', 'InputField', 'ListItem', 'NavigationBar', 'AmountInput'].flatMap((n) => D.comps.filter((c) => c.n === n));
  return (
    <>
      <div className="hero">
        <span className="eyebrow">MyCredo · mobile banking</span>
        <h1>One system for<br /><em>every MyCredo screen</em></h1>
        <p className="sub">Tokens, text styles and {D.comps.length} components taken from the MyCredo Figma library, with live previews in light and dark.</p>
      </div>
      <div className="stats">
        <div><b>{D.comps.length}</b><span>Components</span></div>
        <div><b>{D.type.length}</b><span>Text styles</span></div>
        <div><b>{D.colors.filter((c) => !c.n.startsWith('p-')).length}</b><span>Colour roles</span></div>
        <div><b>32</b><span>Icons in code</span></div>
      </div>
      <h2>Components by category</h2>
      <p className="lead">Pick a category to open its first component.</p>
      <div className="cats">
        {GROUPS.map((g, i) => { const first = COMPS.find((c) => c.g === g)!; return (
          <Link key={g} className={'card cat' + (i === 0 || i === 6 ? ' w2' : '')} href={`/components/${slug(first.n)}/`}>
            <div className="ill">{ILL[g]}</div>
            <div className="meta"><div><b>{g}</b><i>{COMPS.filter((c) => c.g === g).length}</i></div><p>{BLURB[g]}</p></div>
          </Link>); })}
      </div>
      <h2>Foundations</h2>
      <div className="found">
        {FOUNDS.map(([h, t, d, ic]) => <Link key={h} className="card fnd" href={`/${h}/`}><span className="sw">{ic}</span><div><b>{t}</b><span>{d}</span></div></Link>)}
      </div>
      <h2>Start with these</h2>
      <p className="lead">The components most screens are built from.</p>
      <div className="card recent">
        {start.map((c) => { const s = strip(c.s); return (
          <Link key={c.n} className="r" href={`/components/${slug(c.n)}/`}><span className="d">{c.g}</span>
            <span><b style={{ fontWeight: 600 }}>{pretty(c.n)}</b> <span style={{ color: 'var(--muted)' }}>— {s.slice(0, 90)}{s.length > 90 ? '…' : ''}</span></span><NavIcon name="chev" size={12} /></Link>); })}
      </div>
    </>
  );
}
