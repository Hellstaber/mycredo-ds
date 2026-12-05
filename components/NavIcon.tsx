import type { ReactElement } from 'react';

const P = {
  home: <path d="M2.5 7L8 2.5 13.5 7v6.5h-11z" />,
  type: <path d="M3 4V3h10v1M8 3v10M6 13h4" />,
  color: <><circle cx="8" cy="8" r="5.5" /><path d="M8 2.5v11" /></>,
  space: <path d="M2 4v8M14 4v8M5 8h6" />,
  radius: <path d="M3 13V8a5 5 0 0 1 5-5h5" />,
  grad: <><rect x="2.5" y="2.5" width="11" height="11" rx="3" /><path d="M2.5 11L11 2.5" /></>,
  icons: <><rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1" /><rect x="9" y="2.5" width="4.5" height="4.5" rx="1" /><rect x="2.5" y="9" width="4.5" height="4.5" rx="1" /><circle cx="11.25" cy="11.25" r="2.25" /></>,
  a11y: <><circle cx="8" cy="3" r="1.3" /><path d="M3 5.5l5 1 5-1M8 6.5v3l-2.5 4.5M8 9.5l2.5 4.5" /></>,
  write: <path d="M10.5 2.5l3 3-7.5 7.5H3v-3z" />,
  log: <><path d="M8 4.5V8l2.5 1.5" /><circle cx="8" cy="8" r="5.5" /></>,
  chev: <path d="M6 4l4 4-4 4" />,
  search: <><circle cx="7" cy="7" r="4.5" /><path d="M10.5 10.5L14 14" /></>,
  menu: <path d="M2.5 4h11M2.5 8h11M2.5 12h11" />,
  close: <path d="M4 4l8 8M12 4l-8 8" />,
  sun: <><circle cx="8" cy="8" r="3" /><path d="M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1 1M11.6 11.6l1 1M3.4 12.6l1-1M11.6 4.4l1-1" /></>,
  moon: <path d="M13.5 9.5A5.5 5.5 0 0 1 6.5 2.5a5.5 5.5 0 1 0 7 7z" />,
} satisfies Record<string, ReactElement>;

export type NavIconName = keyof typeof P;

export default function NavIcon({ name, size = 15 }: { name: NavIconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{P[name]}</svg>;
}
