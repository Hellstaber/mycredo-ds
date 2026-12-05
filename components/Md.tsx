// Renders the light markdown used in component docs: `code` and **bold**.
import { Fragment } from 'react';

export default function Md({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return <>{parts.map((p, i) =>
    p.startsWith('`') ? <code key={i}>{p.slice(1, -1)}</code>
      : p.startsWith('**') ? <b key={i}>{p.slice(2, -2)}</b>
        : <Fragment key={i}>{p}</Fragment>)}</>;
}
