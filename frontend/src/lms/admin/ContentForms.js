// Forms for the two kinds of interactive page: lessons (content blocks) and quizzes.
import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { lmsAdminAPI, errorMessage, uploadFile } from '../api';
import { inputCls, btnSecondary } from '../components';
import { parseQuizText } from './quizText';

export const newId = () =>
  window.crypto && window.crypto.randomUUID ? window.crypto.randomUUID() : `b-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

const BLOCKS = {
  text: { label: 'Text', make: () => ({ text: '' }) },
  image: { label: 'Picture', make: () => ({ alt: '' }) },
  table: { label: 'Table', make: () => ({ rows: [['', ''], ['', '']] }) },
  activity: { label: 'Micro-activity', make: () => ({ title: 'Micro-activity', prompt: '', fields: [{ id: newId(), label: '' }] }) },
  reveal: { label: 'Hidden answer', make: () => ({ title: '', text: '' }) },
};

const emptyQuestion = () => ({ prompt: '', options: ['', '', '', ''], correct: null });
const Label = ({ children }) => <span className="block text-sm font-semibold text-slate-700 mb-1.5">{children}</span>;
const small = 'text-xs font-bold px-2 py-1 rounded-lg text-slate-600 hover:bg-slate-100 disabled:opacity-30';
const swap = (list, i, j) => {
  const next = [...list];
  [next[i], next[j]] = [next[j], next[i]];
  return next;
};

export function BlocksForm({ courseId, blocks, onChange }) {
  const patch = (id, p) => onChange((list) => list.map((b) => (b.id === id ? { ...b, ...p } : b)));
  return (
    <>
      {blocks.map((b, i) => (
        <div key={b.id} className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="mb-3 flex items-center gap-1">
            <span className="flex-1 font-bold text-slate-900">{BLOCKS[b.type].label}</span>
            <button type="button" className={small} disabled={i === 0} aria-label="Move block up" onClick={() => onChange((l) => swap(l, i, i - 1))}>↑</button>
            <button type="button" className={small} disabled={i === blocks.length - 1} aria-label="Move block down" onClick={() => onChange((l) => swap(l, i, i + 1))}>↓</button>
            <button type="button" className={`${small} !text-rose-600`} onClick={() => onChange((l) => l.filter((x) => x.id !== b.id))}>Remove</button>
          </div>
          <BlockFields courseId={courseId} block={b} patch={(p) => patch(b.id, p)} />
        </div>
      ))}
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-5">
        <p className="mb-3 text-sm font-semibold text-slate-700">Add to this lesson</p>
        <div className="flex flex-wrap gap-2">
          {Object.entries(BLOCKS).map(([type, { label, make }]) => (
            <button key={type} type="button" className={btnSecondary} onClick={() => onChange((l) => [...l, { id: newId(), type, ...make() }])}>+ {label}</button>
          ))}
        </div>
      </div>
    </>
  );
}

function BlockFields({ courseId, block: b, patch }) {
  const [uploading, setUploading] = useState(false);

  const upload = async (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) { toast.error('Please choose a picture'); return; }
    setUploading(true);
    try {
      const { data: target } = await lmsAdminAPI.post(`/courses/${courseId}/upload-url`, { fileName: file.name, contentType: file.type, purpose: 'material' });
      await uploadFile(target, file);
      patch({ storageKey: target.storageKey, asset: undefined, url: URL.createObjectURL(file) });
    } catch (e) {
      toast.error(errorMessage(e, 'Upload failed'));
    } finally {
      setUploading(false);
    }
  };

  if (b.type === 'text')
    return (
      <>
        <textarea rows={8} aria-label="Text" placeholder={"## Learning Intentions\n- Understand…\n- Identify…"} className={inputCls} value={b.text} onChange={(e) => patch({ text: e.target.value })} />
        <p className="mt-1.5 text-xs text-slate-500">Start a line with ## for a heading or - for a bullet. Put **two stars** around words to make them bold.</p>
      </>
    );

  if (b.type === 'image')
    return (
      <div className="space-y-3">
        {b.url && <img src={b.url} alt="" className="max-h-64 rounded-xl border border-slate-200" />}
        <label className={`${btnSecondary} cursor-pointer`}>
          {uploading ? 'Uploading…' : b.url ? 'Replace picture' : 'Choose picture'}
          <input type="file" accept="image/*" className="sr-only" disabled={uploading} onChange={(e) => upload(e.target.files[0])} />
        </label>
        <label className="block">
          <Label>Describe the picture (for screen readers)</Label>
          <input className={inputCls} value={b.alt || ''} onChange={(e) => patch({ alt: e.target.value })} />
        </label>
      </div>
    );

  if (b.type === 'table') {
    const { rows } = b;
    const setCell = (r, c, v) => patch({ rows: rows.map((row, ri) => (ri === r ? row.map((x, ci) => (ci === c ? v : x)) : row)) });
    return (
      <div className="space-y-3">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[480px]">
            <tbody>
              {rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) => (
                    <td key={c} className="p-1 align-top">
                      <textarea
                        rows={r === 0 ? 1 : 3}
                        aria-label={r === 0 ? `Heading ${c + 1}` : `Row ${r}, column ${c + 1}`}
                        placeholder={r === 0 ? 'Heading' : ''}
                        className={`w-full rounded-lg border border-slate-300 px-3 py-2 text-sm ${r === 0 ? 'bg-blue-50 font-bold' : ''}`}
                        value={cell}
                        onChange={(e) => setCell(r, c, e.target.value)}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex flex-wrap gap-1">
          <button type="button" className={small} onClick={() => patch({ rows: [...rows, rows[0].map(() => '')] })}>+ Row</button>
          <button type="button" className={small} disabled={rows[0].length >= 8} onClick={() => patch({ rows: rows.map((r) => [...r, '']) })}>+ Column</button>
          <button type="button" className={small} disabled={rows.length <= 2} onClick={() => patch({ rows: rows.slice(0, -1) })}>Remove last row</button>
          <button type="button" className={small} disabled={rows[0].length <= 1} onClick={() => patch({ rows: rows.map((r) => r.slice(0, -1)) })}>Remove last column</button>
        </div>
      </div>
    );
  }

  if (b.type === 'activity')
    return (
      <div className="space-y-3">
        <label className="block"><Label>Heading</Label><input className={inputCls} value={b.title} onChange={(e) => patch({ title: e.target.value })} /></label>
        <label className="block"><Label>Instructions</Label><textarea rows={4} placeholder="e.g. Think about your school." className={inputCls} value={b.prompt} onChange={(e) => patch({ prompt: e.target.value })} /></label>
        <div className="space-y-2">
          <Label>Answer boxes: one question per box</Label>
          {b.fields.map((f, i) => (
            <div key={f.id} className="flex items-center gap-2">
              <input
                className={inputCls}
                aria-label={`Answer box ${i + 1}`}
                placeholder="e.g. Note down one gap you’ve identified"
                value={f.label}
                onChange={(e) => patch({ fields: b.fields.map((x) => (x.id === f.id ? { ...x, label: e.target.value } : x)) })}
              />
              <button type="button" className={small} disabled={b.fields.length === 1} onClick={() => patch({ fields: b.fields.filter((x) => x.id !== f.id) })}>Remove</button>
            </div>
          ))}
          <button type="button" className={small} onClick={() => patch({ fields: [...b.fields, { id: newId(), label: '' }] })}>+ Answer box</button>
        </div>
      </div>
    );

  return (
    <div className="space-y-3">
      <label className="block"><Label>Heading (always visible)</Label><input className={inputCls} value={b.title} onChange={(e) => patch({ title: e.target.value })} /></label>
      <label className="block"><Label>Answer (hidden until the learner uncovers it)</Label><textarea rows={4} className={inputCls} value={b.text} onChange={(e) => patch({ text: e.target.value })} /></label>
    </div>
  );
}

export function QuizForm({ quiz, onChange }) {
  const [paste, setPaste] = useState('');
  const { questions } = quiz;
  const setQuestions = (fn) => onChange((q) => ({ ...q, questions: fn(q.questions) }));
  const patch = (i, p) => setQuestions((l) => l.map((q, x) => (x === i ? { ...q, ...p } : q)));

  const addPasted = () => {
    const found = parseQuizText(paste);
    if (!found.length) { toast.error('No questions found. Number each question, e.g. "1. What is…"'); return; }
    setQuestions((l) => [...l, ...found]);
    setPaste('');
    const incomplete = found.filter((q) => q.correct === null || q.options.length < 2).length;
    if (incomplete) toast.warn(`${found.length} questions added. ${incomplete} still need a correct answer or options.`);
    else toast.success(`${found.length} questions added`);
  };

  return (
    <>
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <label className="block max-w-xs">
          <Label>Correct answers needed to pass</Label>
          <span className="flex items-center gap-2">
            <input type="number" min="1" max={questions.length || undefined} className={`${inputCls} !w-24`} value={quiz.passMark} onChange={(e) => onChange((q) => ({ ...q, passMark: e.target.value }))} />
            <span className="text-sm text-slate-600">out of {questions.length}</span>
          </span>
        </label>
        <p className="mt-2 text-sm text-slate-600">Everything after this quiz stays locked until the learner passes. They only see the correct answers after passing.</p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <label className="block">
          <Label>Paste questions</Label>
          <textarea
            rows={6}
            className={inputCls}
            value={paste}
            onChange={(e) => setPaste(e.target.value)}
            placeholder={'1. What is the primary goal of inclusive school design?\nA. To provide extra support only when students struggle\nB. To design learning so all students can access it from the start\nCorrect answer: B'}
          />
        </label>
        <button type="button" onClick={addPasted} disabled={!paste.trim()} className={`${btnSecondary} mt-3`}>Add pasted questions</button>
      </div>

      {questions.map((q, i) => (
        <div key={i} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-1">
            <span className="flex-1 font-bold text-slate-900">Question {i + 1}</span>
            <button type="button" className={small} disabled={i === 0} aria-label="Move question up" onClick={() => setQuestions((l) => swap(l, i, i - 1))}>↑</button>
            <button type="button" className={small} disabled={i === questions.length - 1} aria-label="Move question down" onClick={() => setQuestions((l) => swap(l, i, i + 1))}>↓</button>
            <button type="button" className={`${small} !text-rose-600`} onClick={() => setQuestions((l) => l.filter((_, x) => x !== i))}>Remove</button>
          </div>
          <textarea rows={2} aria-label={`Question ${i + 1}`} className={inputCls} value={q.prompt} onChange={(e) => patch(i, { prompt: e.target.value })} />
          <p className="text-xs font-semibold text-slate-600">{q.correct === null ? 'Select the circle next to the correct answer' : 'The selected circle is the correct answer'}</p>
          {q.options.map((o, oi) => (
            <div key={oi} className="flex items-center gap-2">
              <input type="radio" name={`correct-${i}`} className="h-4 w-4 shrink-0 accent-emerald-600" aria-label={`Option ${oi + 1} is correct`} checked={q.correct === oi} onChange={() => patch(i, { correct: oi })} />
              <input className={inputCls} aria-label={`Option ${oi + 1}`} value={o} onChange={(e) => patch(i, { options: q.options.map((x, xi) => (xi === oi ? e.target.value : x)) })} />
              <button
                type="button"
                className={small}
                disabled={q.options.length <= 2}
                onClick={() =>
                  patch(i, {
                    options: q.options.filter((_, xi) => xi !== oi),
                    correct: q.correct === oi || q.correct === null ? null : q.correct > oi ? q.correct - 1 : q.correct,
                  })
                }
              >
                Remove
              </button>
            </div>
          ))}
          <button type="button" className={small} disabled={q.options.length >= 8} onClick={() => patch(i, { options: [...q.options, ''] })}>+ Option</button>
        </div>
      ))}
      <button type="button" className={btnSecondary} onClick={() => setQuestions((l) => [...l, emptyQuestion()])}>+ Question</button>
    </>
  );
}
