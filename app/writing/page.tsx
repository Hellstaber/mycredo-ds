import type { Metadata } from 'next';
import { HIGU } from '@/lib/site';
import { Rules } from '@/components/Pill';
export const metadata: Metadata = { title: 'Writing' };

const X = [
  ['Buttons start with a verb', 'გადარიცხვა', 'კარგი, მოდი!', 'Say what happens. Clever labels slow people down, and screen readers read only the label.'],
  ['Errors say how to fix it', 'პაროლი უნდა შეიცავდეს მინიმუმ 8 სიმბოლოს', 'არასწორი პაროლი', 'Show the message right under the field. No blame, no “oops”.'],
  ['Avoid “we”', 'გვერდი ვერ ჩაიტვირთა', 'ჩვენ ვერ ჩავტვირთეთ გვერდი', 'It’s unclear who “we” is. Describe what happened.'],
  ['Specific confirm buttons', 'ბარათის დაბლოკვა · გაუქმება', 'კი · არა', '“Yes/No” and “OK” are ambiguous. Use “Cancel” (გაუქმება) for the safe way out.'],
  ['Empty screens show the next step', 'შაბლონები ჯერ არ არის · შაბლონის შექმნა', 'აქ არაფერია', 'An empty state is temporary: explain it and offer the action.'],
];

export default function Writing() {
  return (
    <>
      <span className="eyebrow">Foundations</span><h1>Writing</h1>
      <p className="sub">How MyCredo speaks, following the HIG’s writing guidance: a banking voice that feels trustworthy and stable, with tone that changes with the moment.</p>
      <h2>Voice and tone</h2>
      <Rules items={['Voice stays the same: clear, calm, respectful. Tone changes: direct and serious for a blocked card or failed payment, warm for a completed goal.', 'Use plain words. Keep one list of terms (ანგარიში, ბარათი, გადარიცხვა) and never swap synonyms on different screens.', 'Most important information first. One idea per screen in multi-step flows.', 'Flows start with the same word, move with the same word and end with “დასრულება”.', 'Say “tap”, never “click”, on the phone.']} />
      <h2>Do and don’t</h2>
      <div className="dd">{X.map(([h, d, n, w]) => (
        <div className="card" key={h}><b>{h}</b>
          <div className="pair"><div className="do"><span>Do</span>{d}</div><div className="dont"><span>Don’t</span>{n}</div></div>
          <p>{w}</p></div>))}</div>
      <h2>Alerts</h2>
      <Rules items={['Use an alert only for critical, actionable news. Information goes inline or in a banner.', 'Title says what happened in two lines at most; add a message only if it helps.', 'Don’t confirm common actions people can undo. Do confirm rare actions that can’t be undone, like closing an account.', 'The likely action sits on the trailing side or top; “გაუქმება” on the leading side or bottom.']} />
      <p className="lead" style={{ marginTop: 28 }}><a href={HIGU + 'writing'} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--acc)' }}>Read the HIG writing guidance ↗</a></p>
    </>
  );
}
