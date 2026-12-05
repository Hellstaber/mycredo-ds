'use client';
import { useState } from 'react';
import { D } from '@/lib/site';

const SAMPLES = { ka: 'გადარიცხვა ერთ შეხებაში', en: 'Your transfer arrives today' };

export default function TypeView() {
  const [text, setText] = useState('');
  const [script, setScript] = useState('ka');
  const sample = text || SAMPLES[script];
  let g0 = '';
  return (
    <>
      <span className="eyebrow">Foundations</span><h1>Typography</h1>
      <p className="sub">Helvetica Neue for Latin, Noto Sans Georgian for Mkhedruli. Click a style to copy its token.</p>
      <h2>Type scale <span className="n">{D.type.length} styles</span></h2>
      <p className="lead">Uppercase variants are for Latin labels only, never Georgian. Apple’s minimum on iOS is 11pt and the default body is 17pt; MyCredo’s body is 14px, so keep long reading text at Body 1 or larger and support larger text sizes.</p>
      <div className="card specimen">
        <div className="ctl">
          <input placeholder="Type your own sample" value={text} onChange={(e) => setText(e.target.value)} aria-label="Sample text" />
          <div className="seg" role="group" aria-label="Script">
            <button aria-pressed={script === 'ka'} onClick={() => setScript('ka')}>ქართ.</button>
            <button aria-pressed={script === 'en'} onClick={() => setScript('en')}>Latin</button>
          </div>
        </div>
        {D.type.map((t) => {
          const head = t.g !== g0 ? (g0 = t.g, <div className="tgh">{t.g}</div>) : null;
          return (
            <div key={t.name}>{head}
              <div className="ts" data-copy={t.name} title={t.usage || ''}>
                <div className="ex" style={{ fontFamily: `var(--font-${t.fam})`, fontSize: t.fontSize, lineHeight: t.lineHeight, fontWeight: t.fontWeight, letterSpacing: t.letterSpacing || 0 }}>{sample}</div>
                <div className="sp"><b>{t.name}</b><span>{parseInt(t.fontSize)}/{parseInt(t.lineHeight)} · {t.fontWeight}</span>
                  {parseInt(t.fontSize) < 11 && <em className="vd fail">× Below 11pt</em>}</div>
              </div>
            </div>);
        })}
      </div>
    </>
  );
}
