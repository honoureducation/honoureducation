import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { assessmentAPI } from '../services/api';
import { studentLabel, setSelectedStudent } from '../utils/students';
import {
  SECONDARY_FRAMEWORKS,
  SECONDARY_SKILL_ORDER,
  CEFR_BAND_NAMES,
  latestSecondaryResults,
  scoreTextOf,
} from '../utils/secondaryFrameworks';

const LEVEL_STYLES = {
  A1: 'bg-red-50 text-red-700 border-red-200',
  A2: 'bg-orange-50 text-orange-700 border-orange-200',
  B1: 'bg-amber-50 text-amber-700 border-amber-200',
  B2: 'bg-blue-50 text-blue-700 border-blue-200',
  C1: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  C2: 'bg-violet-50 text-violet-700 border-violet-200',
};

const norm = (v) => String(v || '').trim().replace(/\s+/g, ' ').toLowerCase();

// Same records the Assessment Records page shows (works with the live database
// and in offline/demo mode), narrowed to this student: linked by the student
// picker, or saved under exactly the same name.
const belongsTo = (student) => {
  const id = String(student._id);
  const name = norm(studentLabel(student));
  return (a) => {
    if (a.studentRef) return String(a.studentRef) === id;
    if (a.studentCode && student.studentId) return String(a.studentCode) === String(student.studentId);
    return !!name && norm(a.studentName) === name;
  };
};

const formatDate = (d) => {
  if (!d) return '';
  try {
    return new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  } catch (e) {
    return '';
  }
};

/**
 * Pop-up for a secondary student: shows the CEFR level reached in each skill
 * and the matching row of the Y7-13 Assessment-to-Instruction Framework.
 */
export default function StudentNextStepsModal({ student, onClose }) {
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    setResults(null);
    setError('');
    assessmentAPI
      .getAllAssessments()
      .then((list) => {
        if (cancelled) return;
        const mine = (Array.isArray(list) ? list : []).filter(belongsTo(student));
        setResults(latestSecondaryResults(mine));
      })
      .catch((e) => !cancelled && setError(e.message));
    return () => {
      cancelled = true;
    };
  }, [student]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const assessedSkills = results ? SECONDARY_SKILL_ORDER.filter((k) => results[k]) : [];

  return (
    <div
      className="print-keep fixed inset-0 z-50 flex items-start sm:items-center justify-center bg-slate-950/70 p-4 overflow-y-auto print:static print:bg-white print:p-0 print:block"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Next steps for ${studentLabel(student)}`}
    >
      <div
        className="bg-white rounded-3xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden print:max-h-none print:shadow-none print:rounded-none print:overflow-visible"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 p-6 border-b border-slate-100">
          <div>
            <p className="text-[11px] font-black uppercase tracking-widest text-indigo-600">
              Secondary · Assessment to Instruction
            </p>
            <h2 className="text-2xl font-black text-slate-900 mt-1">{studentLabel(student)}</h2>
            <p className="text-sm text-slate-500 mt-0.5">
              {student.yearGroup}
              {student.class ? ` · Class ${student.class}` : ''}
              {student.studentId ? ` · ID ${student.studentId}` : ''}
            </p>
          </div>
          <div className="flex items-center gap-2 print:hidden">
            {assessedSkills.length > 0 && (
              <button
                type="button"
                onClick={() => window.print()}
                className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                Print
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700 text-xl leading-none"
              aria-label="Close"
            >
              ×
            </button>
          </div>
        </div>

        <div className="overflow-y-auto p-6 space-y-6 print:overflow-visible">
          {error && (
            <p className="p-4 rounded-xl bg-rose-50 text-rose-700 text-sm font-semibold">
              Couldn't load this student's assessments: {error}
            </p>
          )}
          {!error && !results && <p className="text-sm text-slate-500">Loading results…</p>}

          {results && (
            <>
              {/* Summary: one tile per skill */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {SECONDARY_SKILL_ORDER.map((skill) => {
                  const r = results[skill];
                  return (
                    <a
                      key={skill}
                      href={r ? `#next-steps-${skill}` : undefined}
                      className={`rounded-2xl border p-3 text-center ${r ? LEVEL_STYLES[r.level] : 'bg-slate-50 border-slate-200 text-slate-400'}`}
                    >
                      <p className="text-[11px] font-black uppercase tracking-wider opacity-80">
                        {SECONDARY_FRAMEWORKS[skill].title}
                      </p>
                      <p className="text-2xl font-black mt-1">{r ? r.level : '—'}</p>
                      <p className="text-[11px] font-bold">{r ? CEFR_BAND_NAMES[r.level] : 'Not assessed yet'}</p>
                    </a>
                  );
                })}
              </div>

              {assessedSkills.length === 0 && (
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-600">
                  No secondary Reading, Writing, Speaking or Listening results have been saved for this student yet.
                  Once an assessment is submitted with this student selected, their next steps will appear here.
                </div>
              )}

              {/* One framework row per assessed skill */}
              {assessedSkills.map((skill) => {
                const { assessment, level } = results[skill];
                const framework = SECONDARY_FRAMEWORKS[skill];
                const row = framework.levels[level];
                const score = scoreTextOf(assessment, skill, level);
                return (
                  <section
                    key={skill}
                    id={`next-steps-${skill}`}
                    className="rounded-2xl border border-slate-200 overflow-hidden break-inside-avoid"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 bg-slate-50 border-b border-slate-200">
                      <div className="flex items-center gap-3">
                        <span className={`px-2.5 py-1 rounded-lg border text-sm font-black ${LEVEL_STYLES[level]}`}>
                          {level}
                        </span>
                        <h3 className="text-base font-black text-slate-900">
                          {framework.title} — {CEFR_BAND_NAMES[level]}
                        </h3>
                      </div>
                      <p className="text-xs font-semibold text-slate-500">
                        {[assessment.assessmentType, score, assessment.term, formatDate(assessment.createdAt)]
                          .filter(Boolean)
                          .join(' · ')}
                      </p>
                    </div>
                    <dl className="divide-y divide-slate-100">
                      {framework.columns.map(([key, label]) => (
                        <div key={key} className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-5 py-2.5">
                          <dt className="text-xs font-extrabold text-slate-500 uppercase tracking-wide">{label}</dt>
                          <dd className="sm:col-span-2 text-sm text-slate-800">{row[key]}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                );
              })}

              <div className="flex justify-end print:hidden">
                <Link
                  to="/assessments?tier=secondary"
                  onClick={() => setSelectedStudent(student)}
                  className="text-sm font-bold text-indigo-600 hover:underline"
                >
                  Assess this student →
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
