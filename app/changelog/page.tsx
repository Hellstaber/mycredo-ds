import type { Metadata } from 'next';
import { D } from '@/lib/site';
export const metadata: Metadata = { title: 'Changelog' };

const LOG: [date: string, title: string, items: string[]][] = [
  ['6 Dec 2026', 'Next.js site', ['The documentation moves to Next.js: one page per section, static export on GitHub Pages.']],
  ['6 Dec 2026', 'Apple HIG review', ['Accessibility and Writing pages; an iOS reference on component pages; text-safe ramp steps and sub-11pt text flagged.']],
  ['6 Dec 2026', 'Documentation site', ['Foundations, component pages with live previews in both themes, guidelines, props and code.']],
  ['29 Nov 2026', 'All components', ['44 more components from the Figma file: navigation, tabs, search, dropdown and filters, tooltip, alert, result, lists and the banking blocks.']],
  ['29 Nov 2026', 'First sync from Figma', [`Theme colours (light and dark), primitives, ${D.type.length} text styles, spacing, radius, shadows and gradients.`, '14 core components: button, inputs, OTP, amount, checkbox, radio, switch, badges and feedback.']],
];

export default function Changelog() {
  return (
    <>
      <span className="eyebrow">Resources</span><h1>Changelog</h1>
      <p className="sub">What changed in the system and when.</p>
      <h2>Releases</h2>
      <div className="log">{LOG.map(([d, t, items]) => (
        <div className="e" key={d + t}><span className="d">{d}</span><div className="card"><b>{t}</b><ul>{items.map((x) => <li key={x}>{x}</li>)}</ul></div></div>))}</div>
      <h2>Still only in Figma</h2>
      <p className="lead">Font files for Helvetica Neue and the Georgian face, 255 of the 285 custom icons, card artwork, avatars and flags.</p>
    </>
  );
}
