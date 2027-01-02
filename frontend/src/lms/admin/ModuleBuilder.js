// Build a whole module in one place: pages on the left, the page editor on the right,
// and a quiz at the end. A module is stored as a course section with its materials.
import React, { useCallback, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { lmsAdminAPI, errorMessage } from '../api';
import { Spinner, TypeIcon, TYPE_LABEL, inputCls, btnPrimary, btnSecondary } from '../components';
import LessonView from '../pages/LessonView';
import QuizView from '../pages/QuizView';
import LessonUploader from './LessonUploader';
import { BlocksForm, QuizForm, newId } from './ContentForms';
import { confirmLeave, setUnsaved } from './leaveGuard';

const isEditable = (type) => type === 'lesson' || type === 'quiz';
const block = (type, fields) => ({ id: newId(), type, ...fields });
const activity = (prompt, labels) =>
  block('activity', { title: 'Micro-activity', prompt, fields: labels.map((label) => ({ id: newId(), label })) });

const lessonPage = (title = '', blocks = [block('text', { text: '' })]) => ({ key: newId(), type: 'lesson', title, blocks, isPreview: false, dirty: false });
const quizPage = (title = 'Quiz') => ({ key: newId(), type: 'quiz', title, quiz: { passMark: 6, questions: [] }, dirty: false });

// The same shape as Module 1, ready to fill in.
const outline = () => [
  lessonPage('Welcome & Learning Intentions'),
  lessonPage('Key Ideas', [block('text', { text: '' }), block('image', { alt: '' }), activity('', [''])]),
  lessonPage('Case Study', [block('text', { text: '' }), activity('', ['']), block('reveal', { title: '', text: '' })]),
  lessonPage('Reflection & Application', [activity('Take a moment to reflect.', ['What is one idea you could adapt immediately?', 'Reflection notes'])]),
  lessonPage('Summary'),
  quizPage('Module Quiz'),
];

// Blocks nobody has filled in yet are left out when saving.
const isBlank = (b) => {
  const empty = (v) => !String(v || '').trim();
  if (b.type === 'text') return empty(b.text);
  if (b.type === 'image') return !b.storageKey && !b.asset;
  if (b.type === 'table') return b.rows.every((r) => r.every(empty));
  if (b.type === 'activity') return empty(b.prompt) && b.fields.every((f) => empty(f.label));
  return empty(b.title) && empty(b.text);
};

// Without `sectionId` it first asks for a name and how to start.
// `open` picks what to show first: { materialId, preview } or { add: 'lesson' | 'quiz' }.
export default function ModuleBuilder({ meta, courseId, sectionId, open, onExit }) {
  const [target, setTarget] = useState(sectionId ? { sectionId, open } : null);
  if (!target) return <Setup meta={meta} courseId={courseId} onCancel={onExit} onReady={setTarget} />;
  return <Builder key={target.sectionId} courseId={courseId} {...target} onExit={onExit} />;
}

// ── Step 1: a name, and what to start from ──────────────────────────────────
function Setup({ meta, courseId, onCancel, onReady }) {
  const [title, setTitle] = useState('');
  const [start, setStart] = useState('outline');
  const [busy, setBusy] = useState(false);
  const templates = (meta && meta.templates) || [];
  const template = templates.find((t) => t.id === start);
  const outdated = meta && !meta.templates;

  const create = async (e) => {
    e.preventDefault();
    if (!template && !title.trim()) { toast.error('Give the module a name'); return; }
    setBusy(true);
    try {
      if (template) {
        const { data } = await lmsAdminAPI.post(`/courses/${courseId}/templates/${template.id}`);
        onReady({ sectionId: data.section._id });
      } else {
        const { data } = await lmsAdminAPI.post(`/courses/${courseId}/sections`, { title });
        onReady({ sectionId: data.section._id, starter: start });
      }
    } catch (err) {
      toast.error(errorMessage(err));
      setBusy(false);
    }
  };

  const options = [
    { id: 'outline', title: 'Ready outline', text: 'Welcome, key ideas, case study, reflection, summary and quiz pages for you to fill in.' },
    { id: 'blank', title: 'Blank module', text: 'One empty page. Add what you need.' },
    ...templates.map((t) => ({ id: t.id, title: t.title, text: 'Complete module with lessons, micro-activities and a 10-question quiz. You can edit everything.' })),
  ];

  return (
        <form onSubmit={create} className="mx-auto max-w-3xl space-y-6 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
          <div>
            <h2 className="text-2xl font-black text-slate-900">Create a module</h2>
            <p className="mt-1 text-slate-600">Pages with micro-activities, then a quiz learners must pass to move on.</p>
          </div>

          {outdated && (
            <p role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm font-semibold text-amber-900">
              The server is running an older version that cannot save modules. Restart the backend, then reload this page.
            </p>
          )}

          <fieldset>
            <legend className="mb-2 text-sm font-bold text-slate-800">Start from</legend>
            <div className="space-y-2">
              {options.map((o) => (
                <label
                  key={o.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-4 focus-within:ring-2 focus-within:ring-emerald-500 ${start === o.id ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200 hover:border-slate-300'}`}
                >
                  <input type="radio" name="start" className="mt-1 h-4 w-4 accent-emerald-600" checked={start === o.id} onChange={() => setStart(o.id)} />
                  <span>
                    <span className="block font-bold text-slate-900">{o.title}</span>
                    <span className="block text-sm text-slate-600">{o.text}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          {!template && (
            <label className="block">
              <span className="mb-1.5 block text-sm font-bold text-slate-800">Module name</span>
              <input className={inputCls} maxLength={200} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Module 2 — Leadership & Whole‑School Culture" />
            </label>
          )}

          <div className="flex flex-wrap justify-end gap-3">
            <button type="button" onClick={onCancel} disabled={busy} className={btnSecondary}>Cancel</button>
            <button disabled={busy || outdated} className={btnPrimary}>{busy ? 'Creating…' : 'Create module'}</button>
          </div>
        </form>
  );
}

// ── Step 2: the builder ─────────────────────────────────────────────────────
function Builder({ courseId, sectionId, starter, open = {}, onExit }) {
  const [course, setCourse] = useState(null);
  const [title, setTitle] = useState('');
  const [savedTitle, setSavedTitle] = useState('');
  const [pages, setPages] = useState(null);
  const [selected, setSelected] = useState(null); // page key, or 'upload'
  const [orderChanged, setOrderChanged] = useState(false);
  const [preview, setPreview] = useState(!!open.preview);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      const { data } = await lmsAdminAPI.get(`/courses/${courseId}`);
      const section = data.curriculum.find((s) => s._id === sectionId);
      if (!section) throw new Error('Module not found');
      let list = await Promise.all(
        section.materials.map(async (m) => {
          const page = { key: m._id, _id: m._id, type: m.type, title: m.title, isPreview: !!m.isPreview, dirty: false };
          if (!isEditable(m.type)) return page;
          const { data: content } = await lmsAdminAPI.get(`/materials/${m._id}/preview`);
          return { ...page, blocks: content.blocks || [], quiz: content.quiz };
        })
      );
      let first = list.find((p) => p._id === open.materialId);
      if (open.add) {
        first = open.add === 'quiz' ? quizPage() : lessonPage(`Page ${list.length + 1}`);
        list.push(first);
      }
      if (!list.length) list = starter === 'outline' ? outline() : [lessonPage('Page 1')];
      if (!alive) return;
      setCourse(data.course);
      setTitle(section.title);
      setSavedTitle(section.title);
      setPages(list);
      setSelected((first || list[0]).key);
    })().catch((e) => {
      if (!alive) return;
      toast.error(errorMessage(e));
      onExit();
    });
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseId, sectionId]);

  const unsaved = !!pages && (orderChanged || title !== savedTitle || pages.some((p) => p.dirty));

  useEffect(() => {
    setUnsaved(unsaved);
    return () => setUnsaved(false);
  }, [unsaved]);

  useEffect(() => {
    if (!unsaved) return undefined;
    const warn = (e) => { e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [unsaved]);

  const patchPage = useCallback((key, change) => {
    setPages((list) => list.map((p) => (p.key === key ? { ...p, ...(typeof change === 'function' ? change(p) : change) } : p)));
  }, []);

  if (!pages) return <Spinner />;

  const index = pages.findIndex((p) => p.key === selected);
  const page = pages[index];

  const addPage = (p) => {
    // New lessons go before a closing quiz, so the quiz stays last.
    const last = pages[pages.length - 1];
    const at = p.type === 'lesson' && last && last.type === 'quiz' ? pages.length - 1 : pages.length;
    setPages([...pages.slice(0, at), p, ...pages.slice(at)]);
    if (at < pages.length) setOrderChanged(true);
    setSelected(p.key);
    setPreview(false);
  };

  const move = (d) => {
    const next = [...pages];
    [next[index], next[index + d]] = [next[index + d], next[index]];
    setPages(next);
    setOrderChanged(true);
  };

  const removePage = async () => {
    if ((page._id || page.dirty) && !window.confirm(`Delete "${page.title || 'this page'}"? This cannot be undone.`)) return;
    if (page._id) {
      setBusy(true);
      try {
        await lmsAdminAPI.delete(`/materials/${page._id}`);
      } catch (e) {
        toast.error(errorMessage(e));
        return;
      } finally {
        setBusy(false);
      }
    }
    const next = pages.filter((p) => p.key !== page.key);
    setPages(next);
    setSelected(next.length ? next[Math.min(index, next.length - 1)].key : null);
  };

  // Saves every changed page. Pages that were never filled in are skipped.
  const save = async () => {
    if (!title.trim()) { toast.error('Give the module a name'); return; }
    setBusy(true);
    const ids = new Map(pages.map((p) => [p.key, p._id]));
    try {
      if (title !== savedTitle) {
        await lmsAdminAPI.put(`/sections/${sectionId}`, { title });
        setSavedTitle(title);
      }
      for (const p of pages.filter((x) => x.dirty)) {
        try {
          if (!p.title.trim()) throw new Error('Give this page a name');
          const payload = { type: p.type, title: p.title, isPreview: p.isPreview };
          if (p.type === 'quiz') payload.quiz = { ...p.quiz, passMark: Number(p.quiz.passMark) };
          else payload.blocks = p.blocks.filter((b) => !isBlank(b)).map(({ url, ...b }) => b);
          const { data } = p._id
            ? await lmsAdminAPI.put(`/materials/${p._id}`, payload)
            : await lmsAdminAPI.post(`/sections/${sectionId}/materials`, payload);
          ids.set(p.key, data.material._id);
          patchPage(p.key, { _id: data.material._id, dirty: false });
        } catch (e) {
          setSelected(p.key);
          setPreview(false);
          throw new Error(`${p.title || 'Untitled page'}: ${errorMessage(e)}`);
        }
      }
      // The server orders all modules of a course together, so send them all.
      const { data } = await lmsAdminAPI.get(`/courses/${courseId}`);
      await lmsAdminAPI.put(`/courses/${courseId}/reorder`, {
        sections: data.curriculum.map((s) => ({
          id: s._id,
          materials: s._id === sectionId ? pages.map((p) => ids.get(p.key)).filter(Boolean) : s.materials.map((m) => m._id),
        })),
      });
      setOrderChanged(false);
      const empty = pages.filter((p) => !ids.get(p.key)).length;
      toast.success(empty ? `Module saved. ${empty} empty page${empty === 1 ? ' was' : 's were'} left out.` : 'Module saved');
    } catch (e) {
      toast.error(errorMessage(e));
    } finally {
      setBusy(false);
    }
  };

  const close = () => {
    if (confirmLeave()) onExit();
  };

  const hasQuiz = pages.some((p) => p.type === 'quiz');

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm lg:sticky lg:top-24 lg:z-20">
        <div className="flex flex-wrap items-center gap-3">
          <label className="min-w-[240px] flex-1">
            <span className="block text-xs font-semibold text-slate-500">{course.title}</span>
            <input aria-label="Module name" className="w-full rounded-lg border border-transparent px-1 py-1 text-lg font-black text-slate-900 hover:border-slate-300 focus:border-blue-500 focus:outline-none" value={title} maxLength={200} disabled={busy} onChange={(e) => setTitle(e.target.value)} />
          </label>
          <span role="status" className={`text-sm font-semibold ${unsaved ? 'text-amber-700' : 'text-slate-500'}`}>{busy ? 'Saving…' : unsaved ? 'Unsaved changes' : ''}</span>
          <button type="button" onClick={close} disabled={busy} className={btnSecondary}>Back to course</button>
          <button type="button" onClick={save} disabled={busy || !unsaved} className={btnPrimary}>Save module</button>
        </div>
        {course.status === 'published' && (
          <p className="mt-2 text-sm text-amber-800">This course is live, so learners see your changes as soon as you save.</p>
        )}
      </div>

        <div className="grid items-start gap-5 lg:grid-cols-[240px_minmax(0,1fr)]">
          <nav aria-label="Module pages" className="rounded-2xl border border-slate-200 bg-white p-3">
            <ol className="space-y-1">
              {pages.map((p, i) => (
                <li key={p.key}>
                  <button
                    type="button"
                    disabled={busy}
                    aria-current={p.key === selected ? 'page' : undefined}
                    onClick={() => setSelected(p.key)}
                    className={`flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left text-sm ${p.key === selected ? 'bg-blue-50 text-blue-900' : 'text-slate-700 hover:bg-slate-50'}`}
                  >
                    <TypeIcon type={p.type} className="mt-0.5 h-4 w-4 shrink-0" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold leading-snug">{i + 1}. {p.title || 'Untitled page'}</span>
                      <span className={`block text-xs ${p.dirty ? 'text-amber-700' : 'text-slate-500'}`}>{p.dirty ? 'Not saved yet' : p._id ? TYPE_LABEL[p.type] : 'Empty'}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <div className="mt-3 grid gap-2 border-t border-slate-100 pt-3">
              <button type="button" disabled={busy} onClick={() => addPage(lessonPage(`Page ${pages.length + 1}`))} className={`${btnSecondary} !py-2 text-sm`}>+ Page</button>
              {!hasQuiz && <button type="button" disabled={busy} onClick={() => addPage(quizPage())} className={`${btnSecondary} !py-2 text-sm`}>+ Quiz</button>}
              <button type="button" disabled={busy} onClick={() => setSelected('upload')} className={`${btnSecondary} !py-2 text-sm`}>+ Video or file</button>
            </div>
          </nav>

          {/* One fieldset so nothing can be edited while a save is running */}
          <fieldset disabled={busy} className="min-w-0 space-y-5">
            {selected === 'upload' ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <h3 className="mb-3 font-bold text-slate-900">Upload videos or files</h3>
                <LessonUploader
                  courseId={courseId}
                  sectionId={sectionId}
                  onAdded={(m) => {
                    setPages((l) => [...l, { key: m._id, _id: m._id, type: m.type, title: m.title, isPreview: !!m.isPreview, dirty: false }]);
                    setOrderChanged(true);
                  }}
                />
                <p className="mt-3 text-sm text-slate-600">Each file becomes its own page at the end of the module. Select it on the left to move it.</p>
              </div>
            ) : !page ? (
              <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">This module has no pages. Add one on the left.</p>
            ) : (
              <>
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="mb-4 flex flex-wrap items-center gap-2">
                    <span className="mr-auto text-sm font-semibold text-slate-600">{TYPE_LABEL[page.type]}</span>
                    {isEditable(page.type) && <button type="button" className={`${btnSecondary} !px-3 !py-1.5 text-sm`} onClick={() => setPreview((v) => !v)}>{preview ? 'Back to editing' : 'Preview'}</button>}
                    <button type="button" className={`${btnSecondary} !px-3 !py-1.5 text-sm`} disabled={index === 0} onClick={() => move(-1)}>Move up</button>
                    <button type="button" className={`${btnSecondary} !px-3 !py-1.5 text-sm`} disabled={index === pages.length - 1} onClick={() => move(1)}>Move down</button>
                    <button type="button" className={`${btnSecondary} !px-3 !py-1.5 text-sm !text-rose-700`} onClick={removePage}>Delete page</button>
                  </div>
                  {isEditable(page.type) ? (
                    <label className="block">
                      <span className="mb-1.5 block text-sm font-semibold text-slate-700">Page name</span>
                      <input className={inputCls} maxLength={200} value={page.title} onChange={(e) => patchPage(page.key, { title: e.target.value, dirty: true })} />
                      {page.type === 'lesson' && (
                        <span className="mt-3 flex items-center gap-2 text-sm text-slate-700">
                          <input type="checkbox" aria-label="Free preview" className="h-4 w-4" checked={page.isPreview} onChange={(e) => patchPage(page.key, { isPreview: e.target.checked, dirty: true })} />
                          Free preview (anyone can view before buying)
                        </span>
                      )}
                    </label>
                  ) : (
                    <p className="text-slate-700"><strong>{page.title}</strong> is an uploaded file. To rename or replace it, go back to the course and choose Edit.</p>
                  )}
                </div>

                {isEditable(page.type) && preview && (
                  <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                    <h2 className="mb-4 text-xl font-bold text-slate-900">{page.title}</h2>
                    {page.type === 'quiz' ? (
                      <QuizView key={page.key} material={{ quiz: { ...page.quiz, total: page.quiz.questions.length, passed: false, attempts: 0 } }} />
                    ) : (
                      <LessonView key={page.key} material={{ blocks: page.blocks.filter((b) => !isBlank(b)) }} />
                    )}
                  </div>
                )}
                {page.type === 'lesson' && !preview && (
                  <BlocksForm key={page.key} courseId={courseId} blocks={page.blocks} onChange={(fn) => patchPage(page.key, (p) => ({ blocks: fn(p.blocks), dirty: true }))} />
                )}
                {page.type === 'quiz' && !preview && (
                  <QuizForm key={page.key} quiz={page.quiz} onChange={(fn) => patchPage(page.key, (p) => ({ quiz: fn(p.quiz), dirty: true }))} />
                )}
              </>
            )}
          </fieldset>
        </div>
    </div>
  );
}
