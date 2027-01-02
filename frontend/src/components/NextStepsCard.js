import React from 'react';
import { frameworkSectionsFor } from '../utils/secondaryFrameworks';

// Chip / tile colours per CEFR level (secondary) or band (primary)
export const LEVEL_STYLES = {
  A1: 'bg-red-50 text-red-700 border-red-200',
  A2: 'bg-orange-50 text-orange-700 border-orange-200',
  B1: 'bg-amber-50 text-amber-700 border-amber-200',
  B2: 'bg-blue-50 text-blue-700 border-blue-200',
  C1: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  C2: 'bg-violet-50 text-violet-700 border-violet-200',
  'Pre-A1': 'bg-rose-50 text-rose-700 border-rose-200',
  'A1.0–A1.2': 'bg-red-50 text-red-700 border-red-200',
  'A2.0–A2.2': 'bg-orange-50 text-orange-700 border-orange-200',
  'A2.3–B1.1': 'bg-amber-50 text-amber-700 border-amber-200',
  'B1.2–B1.3': 'bg-blue-50 text-blue-700 border-blue-200',
  'B2–C1': 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

// Framework columns grouped by how a teacher uses them. Anything not listed
// here is part of the learning focus.
const SUPPORT_KEYS = ['intervention', 'accommodations', 'strategies'];
const PROGRESS_KEYS = ['lookFors', 'success'];

const TONES = {
  support: { dot: 'bg-indigo-500', box: 'bg-indigo-50 border-indigo-100', label: 'text-indigo-700' },
  focus: { dot: 'bg-slate-400', box: 'bg-white border-slate-200', label: 'text-slate-500' },
  progress: { dot: 'bg-emerald-500', box: 'bg-emerald-50 border-emerald-100', label: 'text-emerald-700' },
};

function Group({ title, tone, items }) {
  if (items.length === 0) return null;
  const { dot, box, label } = TONES[tone];
  return (
    <div>
      <h4 className="flex items-center gap-2 mb-2 text-sm font-bold text-slate-900">
        <span className={`w-2 h-2 rounded-full ${dot}`} aria-hidden="true" />
        {title}
      </h4>
      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {items.map(({ title: itemTitle, lines }, i) => (
          <div
            key={itemTitle}
            className={`rounded-xl border px-4 py-3 break-inside-avoid ${box} ${
              items.length % 2 === 1 && i === items.length - 1 ? 'sm:col-span-2' : ''
            }`}
          >
            <dt className={`text-xs font-bold ${label}`}>{itemTitle}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-slate-800 whitespace-pre-line">
              {lines.length === 1 ? (
                lines[0]
              ) : (
                <ul className="list-disc pl-4 space-y-0.5">
                  {lines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/**
 * The framework guidance for one skill at one level, for primary and
 * secondary. Shared by the student pop-up and the Assessment Records details.
 */
export default function NextStepsCard({ framework, level, heading, meta }) {
  const row = framework.levels[level];
  const pick = (test) =>
    framework.columns
      .filter(([key]) => test(key))
      .map(([key, title]) => ({ title, lines: [row[key]] }));
  const more = frameworkSectionsFor(framework, level).map(({ title, items }) => ({ title, lines: items }));

  return (
    <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3.5 bg-slate-50 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <span className={`px-2.5 py-1 rounded-lg border text-sm font-black whitespace-nowrap ${LEVEL_STYLES[level]}`}>
            {level}
          </span>
          <h3 className="text-base font-black text-slate-900">{heading}</h3>
        </div>
        {meta && <p className="text-xs font-medium text-slate-500">{meta}</p>}
      </div>
      <div className="p-5 space-y-6">
        <Group title="Support to put in place" tone="support" items={pick((k) => SUPPORT_KEYS.includes(k))} />
        <Group
          title="Learning focus"
          tone="focus"
          items={pick((k) => !SUPPORT_KEYS.includes(k) && !PROGRESS_KEYS.includes(k))}
        />
        <Group title="Signs of progress" tone="progress" items={pick((k) => PROGRESS_KEYS.includes(k))} />
        <Group title="More guidance" tone="focus" items={more} />
      </div>
    </section>
  );
}
