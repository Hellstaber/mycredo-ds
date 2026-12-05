'use client';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import M from '@/lib/mycredo';
import NavIcon from './NavIcon';
import { COMPS, FOUND, GROUPS, slug, pretty, figmaUrl, type Comp, type Theme } from '@/lib/site';

const ThemeCtx = createContext<Theme>('dark');
export const useTheme = () => useContext(ThemeCtx);

const clean = (p: string) => p.replace(/^\/+|\/+$/g, '');
const compPath = (c: Comp) => '/components/' + slug(c.n) + '/';

function Sidebar({ cur, open, onClose }: { cur: string; open: boolean; onClose: () => void }) {
  const [q, setQ] = useState('');
  const [openG, setOpenG] = useState<Set<string>>(() => new Set());
  const findRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Open the group of the current component.
  useEffect(() => {
    const c = COMPS.find((x) => 'components/' + slug(x.n) === cur);
    if (c) setOpenG((s) => new Set(s).add(c.g));
  }, [cur]);

  // "/" focuses the search field.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = document.activeElement?.tagName ?? '';
      if (e.key === '/' && !/INPUT|TEXTAREA/.test(tag)) { e.preventDefault(); findRef.current?.focus(); }
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);

  const m = (s: string) => !q || s.toLowerCase().includes(q.toLowerCase());
  const found = FOUND.filter((f) => m(f[1]));
  const groups: [string, Comp[]][] = GROUPS
    .map((g): [string, Comp[]] => [g, COMPS.filter((c) => c.g === g && (m(pretty(c.n)) || m(g)))])
    .filter(([, l]) => l.length > 0);
  const showLog = m('changelog');
  const first = found[0] ? '/' + (found[0][0] ? found[0][0] + '/' : '')
    : groups[0] ? compPath(groups[0][1][0]) : showLog ? '/changelog/' : null;

  const toggle = (g: string) => setOpenG((s) => { const n = new Set(s); if (n.has(g)) n.delete(g); else n.add(g); return n; });
  const current = (path: string) => (cur === path ? 'page' : undefined);

  return (
    <aside className={'side' + (open ? ' open' : '')}>
      <div className="sbrand">
        <span className="mk"><M.Icon name="credo-logo" size={18} /></span>
        <div><b>MyCredo</b><small>Design system · v1.0</small></div>
        <button onClick={onClose} aria-label="Close navigation"><NavIcon name="close" size={16} /></button>
      </div>
      <label className="sfind">
        <NavIcon name="search" size={14} />
        <input ref={findRef} type="search" placeholder="Find a component or token" aria-label="Filter navigation" value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && first) { router.push(first); setQ(''); e.currentTarget.blur(); }
            if (e.key === 'Escape') { setQ(''); e.currentTarget.blur(); }
          }} />
        <kbd>/</kbd>
      </label>
      <nav className="snav" aria-label="Sections">
        {found.length > 0 && <>
          <div className="sec">Foundations</div>
          <div className="flat">{found.map(([k, t, icon]) => (
            <Link key={k} href={'/' + (k ? k + '/' : '')} aria-current={current(k)}><NavIcon name={icon} />{t}</Link>))}</div>
        </>}
        {groups.length > 0 && <div className="sec">Components</div>}
        {groups.map(([g, list]) => {
          const isOpen = !!q || openG.has(g);
          return (
            <div key={g} className={'grp' + (isOpen ? ' open' : '')}>
              <button type="button" aria-expanded={isOpen} onClick={() => toggle(g)}><NavIcon name="chev" size={12} />{g}<span className="n">{list.length}</span></button>
              <div className="items">{list.map((c) => (
                <Link key={c.n} href={compPath(c)} aria-current={current('components/' + slug(c.n))}>{pretty(c.n)}</Link>))}</div>
            </div>
          );
        })}
        {showLog && <>
          <div className="sec">Resources</div>
          <div className="flat"><Link href="/changelog/" aria-current={current('changelog')}><NavIcon name="log" />Changelog</Link></div>
        </>}
        {!found.length && !groups.length && !showLog && <div className="nores">Nothing matches.</div>}
      </nav>
    </aside>
  );
}

export default function Shell({ children }: { children: ReactNode }) {
  const cur = clean(usePathname() || '/');
  const [theme, setTheme] = useState<Theme>('dark');
  const [side, setSide] = useState(false);
  const [toast, setToast] = useState('');

  // The inline script in layout.tsx sets data-theme before paint; read it back here.
  useEffect(() => { setTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'); }, []);
  useEffect(() => { setSide(false); window.scrollTo(0, 0); }, [cur]);

  // Any element with data-copy copies its value on click.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const done = (msg: string) => { setToast(msg); clearTimeout(timer); timer = setTimeout(() => setToast(''), 1300); };
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>('[data-copy]');
      if (!el) return;
      e.preventDefault();
      const v = el.dataset.copy ?? '';
      navigator.clipboard?.writeText(v).then(() => done('Copied ' + (v.length > 40 ? 'code' : v)), () => done('Copy blocked here'));
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const flip = () => {
    const t: Theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem('mcds-theme2', t); } catch { /* storage blocked */ }
    setTheme(t);
  };

  const comp = COMPS.find((c) => 'components/' + slug(c.n) === cur);
  const f = FOUND.find((x) => x[0] === cur);

  return (
    <ThemeCtx.Provider value={theme}>
      <Sidebar cur={cur} open={side} onClose={() => setSide(false)} />
      <main className="main">
        <header className="bar">
          <button className="icob menu" onClick={() => setSide(true)} aria-label="Open navigation"><NavIcon name="menu" size={16} /></button>
          <div className="path">{comp
            ? <><span>{comp.g}</span>›<b>{pretty(comp.n)}</b></>
            : <><span>{f ? 'Foundations' : 'Resources'}</span>›<b>{f ? f[1] : 'Changelog'}</b></>}</div>
          <span className="sp" />
          <a className="btn hide-s" href={figmaUrl(comp?.id)} target="_blank" rel="noopener noreferrer">Open in Figma ↗</a>
          <button className="icob" onClick={flip} aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}>
            <NavIcon name={theme === 'dark' ? 'moon' : 'sun'} size={16} />
          </button>
        </header>
        <div className="wrap">{children}</div>
      </main>
      <div className={'toast' + (toast ? ' on' : '')} role="status">{toast}</div>
    </ThemeCtx.Provider>
  );
}
