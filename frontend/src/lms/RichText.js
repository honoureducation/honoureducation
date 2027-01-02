import React from 'react';

// Small, safe formatter for lesson text: "## heading", "- bullet", "**bold**".
// Everything is rendered as React text, so pasted HTML is never executed.
const inline = (line) =>
  line.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    /^\*\*[^*]+\*\*$/.test(part) ? <strong key={i} className="font-bold text-slate-900">{part.slice(2, -2)}</strong> : part
  );

export const InlineText = ({ text }) => <>{inline(String(text || ''))}</>;

export default function RichText({ text, className = '' }) {
  const out = [];
  let list = null;
  let para = null;
  String(text || '').split('\n').forEach((raw, i) => {
    const line = raw.trim();
    const bullet = line.match(/^[-•]\s+(.*)/);
    if (bullet) {
      para = null;
      if (!list) out.push((list = { type: 'ul', key: i, items: [] }));
      list.items.push(bullet[1]);
      return;
    }
    list = null;
    if (!line) {
      para = null;
    } else if (/^#{1,3}\s+/.test(line)) {
      para = null;
      out.push({ type: 'h', key: i, text: line.replace(/^#+\s+/, '') });
    } else {
      if (!para) out.push((para = { type: 'p', key: i, lines: [] }));
      para.lines.push(line);
    }
  });
  return (
    <div className={`space-y-3 leading-relaxed text-slate-700 ${className}`}>
      {out.map((b) => {
        if (b.type === 'h') return <h3 key={b.key} className="pt-2 text-lg font-bold text-slate-900">{inline(b.text)}</h3>;
        if (b.type === 'ul')
          return (
            <ul key={b.key} className="list-disc space-y-1.5 pl-6 marker:text-blue-500">
              {b.items.map((t, i) => <li key={i}>{inline(t)}</li>)}
            </ul>
          );
        return (
          <p key={b.key}>
            {b.lines.map((t, i) => <React.Fragment key={i}>{i > 0 && <br />}{inline(t)}</React.Fragment>)}
          </p>
        );
      })}
    </div>
  );
}
