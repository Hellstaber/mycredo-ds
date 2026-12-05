import type { Metadata } from 'next';
import { D, tok, surf, ratio, verdict, HIGU, type Theme, type Verdict } from '@/lib/site';
import Pill, { Rules } from '@/components/Pill';
export const metadata: Metadata = { title: 'Accessibility' };

const PAIRS: [token: string, use: string][] = [['gray-900', 'Primary text'], ['gray-700', 'Secondary text'], ['gray-600', 'Tertiary text'], ['gray-500', 'Helper text'], ['gray-400', 'Placeholder'], ['secondary-500', 'Links, selection'], ['primary-500', 'Brand orange text'], ['negative-500', 'Error text'], ['positive-500', 'Income, success text'], ['notice-500', 'Warning text'], ['informative-500', 'Info text']];
const TARGETS: [control: string, size: string, status: Verdict, note: string][] = [['Button large / medium', '56 / 48px', 'pass', 'Meets 44pt'], ['Button small', '40px', 'warn', 'Extend hit area to 44pt'], ['Icon button', '48 / 40px', 'warn', '40px variant needs 44pt hit area'], ['Checkbox, radio', '20px', 'warn', 'Make the whole row tappable'], ['Switch', '44×24', 'pass', 'Row gives 44pt height'], ['List row', '53px', 'pass', 'Meets 44pt'], ['Search field', '48px', 'pass', 'Meets 44pt'], ['OTP cell', '64×64', 'pass', 'Meets 44pt'], ['Dropdown row', '32px', 'fail', 'Raise to 44pt'], ['Tab bar item', '20px icon + 10px label', 'warn', 'Item is tall enough; label is too small']];

function Ratio({ n, t }: { n: string; t: Theme }) { const r = ratio(tok(n, t), surf(t)); const [k, l] = verdict(r); return <><b className="mono">{r.toFixed(2)}</b> <Pill k={k}>{l}</Pill></>; }

export default function Accessibility() {
  const small = D.type.filter((t) => parseInt(t.fontSize) < 11);
  return (
    <>
      <span className="eyebrow">Foundations</span><h1>Accessibility</h1>
      <p className="sub">MyCredo checked against Apple’s Human Interface Guidelines: contrast, touch targets, text size, colour and motion. Ratios are computed from the tokens.</p>
      <div className="card hig" style={{ marginTop: 24 }}>
        <div className="hh"><b>Why this matters</b><a href={HIGU + 'accessibility'} target="_blank" rel="noopener noreferrer">HIG · Accessibility ↗</a></div>
        <ul><li>An accessible interface is intuitive, perceivable and adaptable: it never relies on one sense or one signal.</li>
          <li>People use banking apps in sunlight, at night, with large text, VoiceOver and one hand. Every rule below exists for one of those moments.</li></ul>
      </div>
      <h2>Contrast</h2>
      <p className="lead">HIG uses WCAG AA: 4.5:1 for text up to 17pt, 3:1 for 18pt and larger or bold text. Measured on <code>bg-additional</code>, the card surface, in both themes.</p>
      <div className="card tbl"><table><thead><tr><th>Token</th><th>Light</th><th>Dark</th></tr></thead><tbody>
        {PAIRS.map(([n, u]) => <tr key={n}><td><span className="sqd" style={{ background: `var(--${n})` }} /><span className="mono">{n}</span><div className="m">{u}</div></td><td><Ratio n={n} t="light" /></td><td><Ratio n={n} t="dark" /></td></tr>)}
      </tbody></table></div>
      <div style={{ marginTop: 12 }}><Rules items={[
        'In light, use a darker step of positive, notice and informative for text; the 500 steps are for icons and fills next to text.',
        <>In dark, <code>secondary-500</code> is too dim for link text; use a lighter step for links on dark surfaces.</>,
        'White on the orange end of the gradient is about 3:1: keep button labels 16px bold, never regular small text.']} /></div>
      <h2>Touch targets</h2>
      <p className="lead">The iOS default is 44×44pt (28pt is the absolute minimum). Leave about 12pt between controls with a shape and 24pt around those without.</p>
      <div className="card tbl"><table><thead><tr><th>Control</th><th>Size</th><th>Status</th></tr></thead><tbody>
        {TARGETS.map(([a, b, k, t]) => <tr key={a}><td>{a}</td><td className="mono">{b}</td><td><Pill k={k}>{t}</Pill></td></tr>)}
      </tbody></table></div>
      <h2>Text size</h2>
      <p className="lead">iOS default text is 17pt and the minimum is 11pt. Thin weights need larger sizes.</p>
      <Rules items={[
        ...small.map((t) => <><code>{t.name}</code> is {t.fontSize}, below 11pt. {/overline/.test(t.name) ? 'Use overline-2 (12px) or raise it to 11px.' : 'Raise it to 11px.'}</>),
        'The tab bar label is 10px: raise it to 11px.',
        'Support Dynamic Type: let rows grow, stack side-by-side text at large sizes, and keep amounts and names untruncated.',
        'Helvetica Neue covers Latin; iOS also ships SF Georgian, a system face with Dynamic Type for Mkhedruli.']} />
      <h2>Colour is never the only signal</h2>
      <Rules items={['Income and spending: keep the + and − signs, not green and black alone.', 'Alerts and status badges: every tone keeps its icon and text label.', 'Red and green, blue and orange are hard pairs for colour-blind people; Credo’s blue-to-orange brand gradient should never carry meaning by itself.']} />
      <h2>Motion and time</h2>
      <Rules items={['Respect Reduce Motion: replace slides and zooms with fades, and avoid bouncy springs.', 'Don’t auto-dismiss banners that carry information people need; let them close it.', 'Never make people wait for an animation before they can act.']} />
      <h2>VoiceOver</h2>
      <Rules items={['Every icon-only button needs a spoken label (“დახურვა”, “ბარათის დამატება”).', 'Read amounts as one value with currency, and masked card numbers by their last four digits.', 'Offer a visible button for every swipe action.']} />
    </>
  );
}
