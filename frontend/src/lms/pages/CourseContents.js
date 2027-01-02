// The list of modules and pages: a side panel on large screens, a drawer on small ones.
import React from 'react';
import { formatDuration } from '../api';
import { TYPE_LABEL } from '../components';

const ICON = {
  done: 'M5 13l4 4L19 7',
  locked: 'M8 11V8a4 4 0 118 0v3M6 11h12v9H6z',
};

const Mark = ({ state }) => (
  <span
    aria-hidden="true"
    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
      state === 'done' ? 'bg-emerald-600 text-white' : state === 'locked' ? 'text-slate-500' : 'border-2 border-slate-300 bg-white'
    }`}
  >
    {ICON[state] && (
      <svg className={state === 'done' ? 'h-3 w-3' : 'h-4 w-4'} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={state === 'done' ? 3.5 : 2}>
        <path strokeLinecap="round" strokeLinejoin="round" d={ICON[state]} />
      </svg>
    )}
  </span>
);

export default function CourseContents({ curriculum, currentId, onSelect }) {
  return (
    <nav aria-label="Course contents">
      {curriculum.map((s) => {
        const done = s.materials.filter((m) => m.completed).length;
        const total = s.materials.length;
        return (
          <details key={s._id} open={curriculum.length === 1 || s.materials.some((m) => m._id === currentId)} className="group border-b border-slate-200">
            <summary className="flex cursor-pointer list-none items-start gap-3 px-5 py-4 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 [&::-webkit-details-marker]:hidden">
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold leading-snug text-slate-900">{s.title}</span>
                <span className="mt-1 block text-xs text-slate-600">{total && done === total ? 'Complete' : `${done} of ${total} complete`}</span>
              </span>
              <svg aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-slate-500 transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </summary>
            <ol className="px-3 pb-3">
              {s.materials.map((m) => {
                const state = m.completed ? 'done' : m.locked ? 'locked' : 'open';
                const current = m._id === currentId;
                return (
                  <li key={m._id}>
                    <button
                      type="button"
                      disabled={m.locked}
                      aria-current={current ? 'page' : undefined}
                      onClick={() => onSelect(m._id)}
                      className={`flex min-h-[44px] w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                        current ? 'bg-blue-100 font-semibold text-blue-950' : m.locked ? 'cursor-not-allowed text-slate-500' : 'text-slate-700 hover:bg-slate-200/60'
                      }`}
                    >
                      <Mark state={state} />
                      <span className="min-w-0 flex-1">
                        <span className="block leading-snug">{m.title}</span>
                        <span className={`mt-0.5 block text-xs font-normal ${current ? 'text-blue-900' : 'text-slate-500'}`}>
                          {m.durationSec ? formatDuration(m.durationSec) : m.type === 'lesson' ? 'Lesson' : TYPE_LABEL[m.type]}
                          {state === 'done' && ' · Complete'}
                          {state === 'locked' && ' · Locked'}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </details>
        );
      })}
    </nav>
  );
}
