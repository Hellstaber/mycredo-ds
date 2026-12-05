'use client';
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import M from '@/lib/mycredo';
import NavIcon from './NavIcon';
import { COMPS, FOUND, GROUPS, D, slug, pretty, figmaUrl } from '@/lib/site';

const ThemeCtx = createContext('dark');
export const useTheme = () => useContext(ThemeCtx);

const clean = (p) => p.replace(/^\/+|\/+$/g, '');

function Sidebar({ cur, open, onClose }) {
  const [q, setQ] = useState('');
  const [openG, setOpenG] = useState(() => new Set());
  const findRef = useRef(null);
  const router = useRouter();
  const curComp = COMPS.find((c) => 'components/' + slug(c.n) === cur);
  useEffect(() => { if (curComp) setOpenG((s) => new Set(s).add(curComp.g)); }, [cur]);
  useEffect(() => {
    const k = (e) => { if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); findRef.current?.focus(); } };
    addEventListener('keydown', k); return () => removeEventListener('keydown', k);
  }, []);
  const m = (s) => !q || s.toLowerCase().includes(q.toLowerCase());
  const found = FOUND.filter((f) => m(f[1]));
  const groups = GROUPS.map((g) => [g, COMPS.filter((c) => c.g === g && (m(pretty(c.n)) || m(g)))]).filter((x) => x[1].length);
  const first = found[0] ? '/' + (found[0][0] ? found[0][0] + '/' : '') : groups[0] ? '/components/' + slug(groups[0][1][0].n) + '/' : m('changelog') ? '/changelog/' : null;
  const toggle = (g) => setOpenG((s) => { const n = new Set(s); n.has(g) ? n.delete(g) : n.add(g); return n; });
  return (
    <aside className={'side' + (open ? ' open' : '')}>
      <div className="sbrand"><span className="mk"><M.Icon name="credo-logo" size={18} /></span><div><b>MyCredo</b><small>Design system · v1.0</small></div>
        <button onClick={onClose} aria-label="Close navigation"><NavIcon name="close" size={16} /></button></div>
      <label className="sfind"><NavIcon name="search" size={14} />
        <input ref={findRef} type="search" placeholder="Find a component or token" aria-label="Filter navigation" value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && first) { router.push(first); setQ(''); e.target.blur(); } if (e.key === 'Escape') { setQ(''); e.target.blur(); } }} />
        <kbd>/</kbd></label>
      <nav className="snav" aria-label="Sections">
        {found.length > 0 && <><div className="sec">Foundations</div><div className="flat">
          {found.map(([k, t, i]) => <Link key={k} href={'/' + (k ? k + '/' : '')} aria-current={cur === k ? 'page' : undefined}><NavIcon name={i} />{t}</Link>)}</div></>}
        {groups.length > 0 && <div className="sec">Components</div>}
        {groups.map(([g, l]) => { const o = !!q || openG.has(g); return (
          <div key={g} className={'grp' + (o ? ' open' : '')}>
            <button type="button" aria-expanded={o} onClick={() => toggle(g)}><NavIcon name="chev" size={12} />{g}<span className="n">{l.length}</span></button>
            <div className="items">{l.map((c) => <Link key={c.n} href={'/components/' + slug(c.n) + '/'} aria-current={cur === 'components/' + slug(c.n) ? 'page' : undefined}>{pretty(c.n)}</Link>)}</div>
          </div>); })}
        {m('changelog') && <><div className="sec">Resources</div><div className="flat"><Link href="/changelog/" aria-current={cur === 'changelog' ? 'page' : undefined}><NavIcon name="log" />Changelog</Link></div></>}
        {!found.length && !groups.length && !m('changelog') && <div className="nores">Nothing matches.</div>}
      </nav>
    </aside>
  );
}

export default function Shell({ children }) {
  const cur = clean(usePathname() || '/');
  const [theme, setTheme] = useState('dark');
  const [side, setSide] = useState(false);
  const [toast, setToast] = useState('');
  useEffect(() => { setTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'); }, []);
  useEffect(() => { setSide(false); window.scrollTo(0, 0); }, [cur]);
  useEffect(() => {
    let t;
    const onClick = (e) => {
      const el = e.target.closest('[data-copy]'); if (!el) return;
      e.preventDefault(); const v = el.dataset.copy;
      const done = (msg) => { setToast(msg); clearTimeout(t); t = setTimeout(() => setToast(''), 1300); };
      try { navigator.clipboard.writeText(v).then(() => done('Copied ' + (v.length > 40 ? 'code' : v)), () => done('Copy blocked here')); } catch { done('Copy blocked here'); }
    };
    document.addEventListener('click', onClick); return () => document.removeEventListener('click', onClick);
  }, []);
  const flip = () => { const t = theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = t; try { localStorage.setItem('mcds-theme2', t); } catch {} setTheme(t); };
  const comp = COMPS.find((c) => 'components/' + slug(c.n) === cur);
  const f = FOUND.find((x) => x[0] === cur);
  return (
    <ThemeCtx.Provider value={theme}>
      <Sidebar cur={cur} open={side} onClose={() => setSide(false)} />
      <main className="main">
        <header className="bar">
          <button className="icob menu" onClick={() => setSide(true)} aria-label="Open navigation"><NavIcon name="menu" size={16} /></button>
          <div className="path">{comp ? <><span>{comp.g}</span>›<b>{pretty(comp.n)}</b></> : <><span>{f ? 'Foundations' : 'Resources'}</span>›<b>{f ? f[1] : 'Changelog'}</b></>}</div>
          <span className="sp" />
          <a className="btn hide-s" href={figmaUrl(comp?.id)} target="_blank" rel="noopener noreferrer">Open in Figma ↗</a>
          <button className="icob" onClick={flip} aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}><NavIcon name={theme === 'dark' ? 'moon' : 'sun'} size={16} /></button>
        </header>
        <div className="wrap">{children}</div>
      </main>
      <div className={'toast' + (toast ? ' on' : '')} role="status">{toast}</div>
    </ThemeCtx.Provider>
  );
}
