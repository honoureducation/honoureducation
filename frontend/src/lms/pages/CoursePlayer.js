import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { learnerAPI, errorMessage } from '../api';
import { Spinner, EmptyState, ProgressBar, btnPrimary, btnSecondary } from '../components';
import CourseContents from './CourseContents';
import MaterialViewer from './MaterialViewer';

const Arrow = ({ back }) => (
  <svg aria-hidden="true" className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d={back ? 'M15 19l-7-7 7-7' : 'M9 5l7 7-7 7'} />
  </svg>
);

export default function CoursePlayer() {
  const { slug } = useParams();
  const [params, setParams] = useSearchParams();
  const [course, setCourse] = useState(null);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [content, setContent] = useState(null);
  const [contentLoading, setContentLoading] = useState(false);
  const [reload, setReload] = useState(0);
  const [saving, setSaving] = useState(false);
  const drawer = useRef(null);
  const heading = useRef(null);
  const moved = useRef(false); // true once the learner has changed page

  const loadCourse = useCallback(async () => {
    const { data } = await learnerAPI.get(`/me/courses/${slug}`);
    setCourse(data.course);
    setProgress(data.progressPercent);
  }, [slug]);

  useEffect(() => {
    loadCourse()
      .catch((e) => setError(errorMessage(e)))
      .finally(() => setLoading(false));
  }, [loadCourse]);

  const flat = useMemo(() => (course ? course.curriculum.flatMap((s) => s.materials) : []), [course]);
  const wantedId = params.get('m');
  const currentId = flat.some((m) => m._id === wantedId) ? wantedId : (flat.find((m) => !m.completed) || flat[0] || {})._id;
  const index = flat.findIndex((m) => m._id === currentId);
  const current = flat[index];
  const next = flat[index + 1];
  const section = course && course.curriculum.find((s) => s.materials.some((m) => m._id === currentId));
  const currentLocked = !!(current && current.locked);
  const doneCount = flat.filter((m) => m.completed).length;
  const finished = flat.length > 0 && doneCount === flat.length;
  const unfinished = flat.find((m) => !m.completed && !m.locked && m._id !== currentId);

  // Keep the page in the address. Otherwise finishing it would make the "first unfinished
  // page" change, and a learner who just passed a quiz would never see their answers.
  useEffect(() => {
    if (currentId && wantedId !== currentId) setParams({ m: currentId }, { replace: true });
  }, [currentId, wantedId, setParams]);

  useEffect(() => {
    if (!currentId || currentLocked) return undefined;
    let alive = true;
    setContentLoading(true);
    learnerAPI
      .get(`/me/materials/${currentId}`)
      .then((r) => alive && setContent(r.data.material))
      .catch((e) => alive && (setContent(null), toast.error(errorMessage(e))))
      .finally(() => alive && setContentLoading(false));
    return () => { alive = false; };
  }, [currentId, currentLocked, reload]);

  useEffect(() => {
    if (moved.current && heading.current) heading.current.focus({ preventScroll: true });
  }, [currentId]);

  const go = (id) => {
    moved.current = true;
    setParams({ m: id });
    if (drawer.current && drawer.current.open) drawer.current.close();
    window.scrollTo(0, 0);
  };

  const patchMaterial = (id, patch) =>
    setCourse((c) => ({
      ...c,
      curriculum: c.curriculum.map((s) => ({ ...s, materials: s.materials.map((m) => (m._id === id ? { ...m, ...patch } : m)) })),
    }));

  const save = useCallback(async (id, body) => {
    try {
      const { data } = await learnerAPI.post(`/me/materials/${id}/progress`, body);
      setProgress(data.progressPercent);
    } catch (e) { /* progress saving is best-effort */ }
  }, []);

  const setCompleted = async (completed) => {
    setSaving(true);
    try {
      const { data } = await learnerAPI.post(`/me/materials/${current._id}/progress`, { completed });
      setProgress(data.progressPercent);
      patchMaterial(current._id, { completed });
    } catch (e) {
      toast.error(errorMessage(e, 'Your progress was not saved. Please try again.'));
      return;
    } finally {
      setSaving(false);
    }
    if (completed && next && !next.locked) go(next._id);
  };

  const saveResponses = (responses) => learnerAPI.put(`/me/materials/${content._id}/responses`, { responses });

  const submitQuiz = async (answers) => {
    const { data } = await learnerAPI.post(`/me/materials/${content._id}/quiz`, { answers });
    // Passing opens the lessons after this quiz, so refresh the contents list.
    if (data.passed) await loadCourse().catch(() => {});
    return data;
  };

  const onPosition = (pos, dur) => {
    const body = { lastPositionSec: pos };
    if (dur && pos / dur >= 0.9 && !current.completed) {
      body.completed = true;
      patchMaterial(current._id, { completed: true });
    }
    save(current._id, body);
  };

  const onEnded = () => {
    if (!current.completed) {
      patchMaterial(current._id, { completed: true });
      save(current._id, { completed: true });
    }
  };

  if (loading) return <Spinner />;
  if (error || !course)
    return (
      <div className="max-w-3xl mx-auto px-4 py-16">
        <EmptyState title="Course unavailable" action={<Link to="/learn/my-courses" className={btnPrimary}>My courses</Link>}>{error}</EmptyState>
      </div>
    );

  const contents = <CourseContents curriculum={course.curriculum} currentId={currentId} onSelect={go} />;
  const quizPending = current && current.type === 'quiz' && !current.completed;
  const blocker = flat.find((m) => m.type === 'quiz' && !m.completed);
  const actionCls = `${btnPrimary} min-h-[44px] !px-4 text-sm sm:!px-5 sm:text-base`;

  let action = null;
  if (currentLocked || quizPending) action = null;
  else if (current && !current.completed)
    action = (
      <button type="button" disabled={saving || contentLoading || !content} onClick={() => setCompleted(true)} className={actionCls}>
        {saving ? 'Saving…' : next ? 'Complete and continue' : 'Complete'}
      </button>
    );
  else if (next && !next.locked)
    action = <button type="button" onClick={() => go(next._id)} className={actionCls}>Next <Arrow /></button>;
  else if (unfinished)
    action = <button type="button" onClick={() => go(unfinished._id)} className={actionCls}>Go to unfinished page</button>;
  else action = <Link to="/learn/my-courses" className={actionCls}>Back to my courses</Link>;

  return (
    <div className="bg-white">
      {/* Course bar */}
      <div className="border-b border-slate-200 bg-white">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 px-4 py-4 sm:px-6 lg:px-8">
          <div className="min-w-0 flex-1 basis-64">
            <Link to="/learn/my-courses" className="inline-flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-slate-900"><Arrow back /> My courses</Link>
            <p className="mt-1 text-lg font-bold leading-snug text-slate-900 sm:text-xl">{course.title}</p>
          </div>
          {flat.length > 0 && (
            <div className="w-full sm:w-64">
              <div className="mb-1.5 flex justify-between text-sm text-slate-600">
                <span>{doneCount} of {flat.length} complete</span>
                <span className="font-semibold text-slate-900">{progress}%</span>
              </div>
              <ProgressBar value={progress} />
            </div>
          )}
        </div>
      </div>

      {flat.length === 0 ? (
        <div className="mx-auto max-w-3xl px-4 py-16"><EmptyState title="No lessons yet">The instructor is still adding content to this course.</EmptyState></div>
      ) : (
        <div className="lg:grid lg:grid-cols-[300px_minmax(0,1fr)] xl:grid-cols-[340px_minmax(0,1fr)]">
          <aside className="hidden border-r border-slate-200 bg-slate-50 lg:block">
            <div className="sticky top-[72px] max-h-[calc(100vh-72px)] overflow-y-auto xl:top-20 xl:max-h-[calc(100vh-5rem)]">{contents}</div>
          </aside>

          <div className="flex min-h-[calc(100vh-10rem)] flex-col">
            <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-6 sm:px-8 sm:py-10">
              {finished && (
                <div className="mb-8 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-4">
                  <p className="font-bold text-emerald-950">Course complete</p>
                  <p className="mt-0.5 text-sm text-emerald-950">You have finished every page. You can come back and review them at any time.</p>
                </div>
              )}
              <header className="mb-6 sm:mb-8">
                <p className="text-sm text-slate-600">
                  {section && `${section.title} · Page ${section.materials.findIndex((m) => m._id === currentId) + 1} of ${section.materials.length}`}
                </p>
                <h1 ref={heading} tabIndex={-1} className="mt-1.5 text-2xl font-bold leading-tight tracking-tight text-slate-900 [text-wrap:balance] focus:outline-none sm:text-3xl">{current.title}</h1>
                {current.completed && current.type !== 'quiz' && (
                  <p className="mt-3 flex flex-wrap items-center gap-x-3 text-sm">
                    <span className="font-semibold text-emerald-800">Page complete</span>
                    <button type="button" disabled={saving} onClick={() => setCompleted(false)} className="py-1 text-slate-600 underline hover:text-slate-900">Mark as not done</button>
                  </p>
                )}
              </header>

              {currentLocked ? (
                <EmptyState
                  title="This page is locked"
                  action={blocker && <button type="button" onClick={() => go(blocker._id)} className={btnPrimary}>Go to the quiz</button>}
                >
                  {blocker ? `Pass "${blocker.title}" to open it.` : 'Finish the earlier pages to open it.'}
                </EmptyState>
              ) : contentLoading ? (
                <Spinner />
              ) : content && content._id === currentId ? (
                <MaterialViewer material={content} startAt={current.lastPositionSec} onPosition={onPosition} onEnded={onEnded} onSaveResponses={saveResponses} onSubmitQuiz={submitQuiz} />
              ) : (
                <EmptyState title="This page could not be loaded" action={<button type="button" onClick={() => setReload((n) => n + 1)} className={btnPrimary}>Try again</button>}>
                  Check your connection and try again.
                </EmptyState>
              )}
            </main>

            {/* Always within reach, including on phones */}
            <div className="sticky bottom-0 z-30 border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)]">
              <div className="mx-auto flex max-w-4xl items-center gap-2 px-4 py-3 sm:gap-3 sm:px-8">
                <button type="button" disabled={index <= 0} onClick={() => go(flat[index - 1]._id)} aria-label="Previous page" className={`${btnSecondary} min-h-[44px] min-w-[44px] !px-3 text-sm sm:!px-5 sm:text-base`}>
                  <Arrow back /><span className="hidden sm:inline">Previous</span>
                </button>
                <button type="button" onClick={() => drawer.current.showModal()} className={`${btnSecondary} min-h-[44px] !px-4 text-sm sm:text-base lg:hidden`}>Contents</button>
                <div className="ml-auto flex items-center text-right">
                  {action || <span className="text-sm text-slate-600">{next ? 'Pass the quiz to continue' : 'Pass the quiz to finish'}</span>}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <dialog
        ref={drawer}
        aria-label="Course contents"
        onClick={(e) => e.target === drawer.current && drawer.current.close()}
        className="m-0 h-full max-h-full w-[min(22rem,88vw)] max-w-none bg-slate-50 p-0 shadow-2xl backdrop:bg-slate-900/60"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-slate-200 bg-white py-2 pl-5 pr-2">
            <p className="font-bold text-slate-900">Contents</p>
            <button type="button" onClick={() => drawer.current.close()} className="min-h-[44px] rounded-lg px-3 text-sm font-semibold text-slate-700 hover:bg-slate-100">Close</button>
          </div>
          <div className="flex-1 overflow-y-auto">{contents}</div>
        </div>
      </dialog>
    </div>
  );
}
