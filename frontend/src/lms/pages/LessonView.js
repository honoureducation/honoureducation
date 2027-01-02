// An interactive lesson: text, pictures, tables, micro-activities and answers to uncover.
import React, { useCallback, useEffect, useRef, useState } from 'react';
import RichText, { InlineText } from '../RichText';
import { inputCls } from '../components';

const SAVE_DELAY = 800;

// onSave(responses) stores micro-activity answers; without it (preview) typing is not kept.
export default function LessonView({ material, onSave }) {
  const [answers, setAnswers] = useState(material.responses || {});
  const [status, setStatus] = useState(''); // '' | 'saving' | 'saved' | 'error'
  const pending = useRef({});
  const timer = useRef(null);
  const save = useRef(onSave);
  const mounted = useRef(true);
  save.current = onSave;

  const flush = useCallback(async () => {
    clearTimeout(timer.current);
    const batch = pending.current;
    if (!save.current || Object.keys(batch).length === 0) return;
    pending.current = {};
    if (mounted.current) setStatus('saving');
    try {
      await save.current(batch);
      if (mounted.current) setStatus('saved');
    } catch (e) {
      pending.current = { ...batch, ...pending.current }; // keep unsaved text for the next try
      if (mounted.current) setStatus('error');
    }
  }, []);

  // Save whatever is left when the learner moves to another lesson.
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      flush();
    };
  }, [flush]);

  const type = (id, value) => {
    setAnswers((a) => ({ ...a, [id]: value }));
    pending.current[id] = value;
    clearTimeout(timer.current);
    timer.current = setTimeout(flush, SAVE_DELAY);
  };

  return (
    <div className="space-y-8">
      {(material.blocks || []).map((b) => {
        if (b.type === 'text') return <RichText key={b.id} text={b.text} className="max-w-[70ch] text-base sm:text-[17px]" />;
        if (b.type === 'image') return <Picture key={b.id} url={b.url} alt={b.alt} />;
        if (b.type === 'table') return <LessonTable key={b.id} rows={b.rows} />;
        if (b.type === 'reveal') return <Reveal key={b.id} title={b.title} text={b.text} />;
        if (b.type === 'activity') {
          const answered = b.fields.filter((f) => (answers[f.id] || '').trim()).length;
          return (
            <section key={b.id} className="overflow-hidden rounded-xl border border-blue-200 bg-white">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 bg-blue-50 px-4 py-3 sm:px-6">
                <h2 className="text-lg font-bold text-blue-950">{b.title}</h2>
                <span className="text-sm text-blue-950">{answered} of {b.fields.length} answered</span>
              </div>
              <div className="p-4 sm:p-6">
                <RichText text={b.prompt} className="max-w-[70ch]" />
                <div className="mt-5 space-y-5">
                  {b.fields.map((f) => (
                    <label key={f.id} className="block">
                      {f.label && <span className="mb-2 block font-semibold leading-snug text-slate-900">{f.label}</span>}
                      <textarea
                        rows={4}
                        maxLength={5000}
                        aria-label={f.label ? undefined : b.title}
                        className={`${inputCls} block min-h-[112px] resize-y bg-white`}
                        placeholder="Type your answer here"
                        value={answers[f.id] || ''}
                        onChange={(e) => type(f.id, e.target.value)}
                        onBlur={flush}
                      />
                    </label>
                  ))}
                </div>
                <p role="status" className={`mt-4 text-sm ${status === 'error' ? 'font-semibold text-rose-700' : 'text-slate-600'}`}>
                  {!onSave && 'Preview only: answers are not saved here.'}
                  {onSave && status === '' && 'Your answers are saved automatically.'}
                  {status === 'saving' && 'Saving…'}
                  {status === 'saved' && 'Saved ✓'}
                  {status === 'error' && (
                    <>Not saved. Check your connection. <button type="button" onClick={flush} className="underline">Try again</button></>
                  )}
                </p>
              </div>
            </section>
          );
        }
        return null;
      })}
    </div>
  );
}

// Infographics have small print, so every picture opens full size.
function Picture({ url, alt }) {
  const dialog = useRef(null);
  return (
    <figure>
      <button
        type="button"
        onClick={() => dialog.current.showModal()}
        aria-label={`Enlarge picture${alt ? `: ${alt}` : ''}`}
        className="mx-auto block max-w-full cursor-zoom-in rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
      >
        <img src={url} alt={alt || ''} className="max-h-[560px] max-w-full rounded-xl border border-slate-200" />
        <span className="mt-2 block text-center text-sm font-semibold text-blue-700">Enlarge picture</span>
      </button>
      <dialog
        ref={dialog}
        aria-label={alt || 'Picture'}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        className="m-auto max-h-[96vh] w-[min(1100px,96vw)] max-w-none overflow-hidden rounded-xl bg-white p-0 backdrop:bg-slate-900/80"
      >
        <div className="flex max-h-[96vh] flex-col">
          <div className="flex justify-end border-b border-slate-200 p-1.5">
            <button type="button" onClick={() => dialog.current.close()} className="min-h-[44px] rounded-lg px-4 text-sm font-semibold text-slate-700 hover:bg-slate-100">Close</button>
          </div>
          {/* On phones the picture is wider than the screen and can be dragged around */}
          <div className="overflow-auto p-2"><img src={url} alt={alt || ''} className="mx-auto w-[640px] max-w-none sm:w-auto sm:max-w-full" /></div>
        </div>
      </dialog>
    </figure>
  );
}

function LessonTable({ rows }) {
  const [head, ...body] = rows;
  return (
    <>
      <div className="hidden overflow-x-auto rounded-xl border border-slate-200 md:block">
        <table className="w-full text-left text-[15px]">
          <thead className="bg-slate-100 text-slate-900">
            <tr>{head.map((c, i) => <th key={i} scope="col" className="px-4 py-3 font-bold"><InlineText text={c} /></th>)}</tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {body.map((r, ri) => (
              <tr key={ri} className="align-top">
                {r.map((c, i) => <td key={i} className={`px-4 py-4 leading-relaxed ${i === 0 ? 'font-semibold text-slate-900' : 'text-slate-700'}`}><InlineText text={c} /></td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Small screens: one block per row, so nothing scrolls sideways */}
      <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 md:hidden">
        {body.map((r, ri) => (
          <li key={ri} className="p-4">
            <p className="font-bold text-slate-900"><InlineText text={r[0]} /></p>
            <dl className="mt-3 space-y-3">
              {r.slice(1).map((c, i) => (
                <div key={i}>
                  <dt className="text-sm font-semibold text-slate-600"><InlineText text={head[i + 1]} /></dt>
                  <dd className="mt-0.5 leading-relaxed text-slate-800"><InlineText text={c} /></dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </>
  );
}

function Reveal({ title, text }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`rounded-xl border ${open ? 'border-emerald-200 bg-emerald-50' : 'border-slate-300 bg-slate-50'}`}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex min-h-[56px] w-full flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-xl px-4 py-3.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 sm:px-6"
      >
        <span className="font-bold text-slate-900">{title}</span>
        <span className="text-sm font-bold text-blue-700">{open ? 'Hide answer' : 'Uncover answer'}</span>
      </button>
      {open && <div className="px-4 pb-5 sm:px-6"><RichText text={text} className="max-w-[70ch]" /></div>}
    </div>
  );
}
