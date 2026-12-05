export default function Pill({ k, children }) {
  return <span className={'vd ' + k}>{k === 'pass' ? '✓' : k === 'warn' ? '!' : '×'} {children}</span>;
}
export function Rules({ items }) {
  return <ul className="rules">{items.map((x, i) => <li key={i}><span>{x}</span></li>)}</ul>;
}
