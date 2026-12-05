import type { ReactNode } from 'react';
import type { Verdict } from '@/lib/site';

export default function Pill({ k, children }: { k: Verdict; children: ReactNode }) {
  return <span className={'vd ' + k}>{k === 'pass' ? '✓' : k === 'warn' ? '!' : '×'} {children}</span>;
}

export function Rules({ items }: { items: ReactNode[] }) {
  return <ul className="rules">{items.map((x, i) => <li key={i}><span>{x}</span></li>)}</ul>;
}
