import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { assessmentAPI } from '../services/api';
import { studentLabel, setSelectedStudent, tierForYearGroup } from '../utils/students';
import {
  SECONDARY_FRAMEWORKS,
  SECONDARY_SKILL_ORDER as SKILL_ORDER,
  CEFR_BAND_NAMES,
  latestSecondaryResults,
  scoreTextOf,
} from '../utils/secondaryFrameworks';
import { PRIMARY_FRAMEWORKS, latestPrimaryResults } from '../utils/primaryFrameworks';
import NextStepsCard, { LEVEL_STYLES } from './NextStepsCard';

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
 * Pop-up for a student: shows the CEFR level reached in each skill and the
 * matching row of the Primary (FS1-Year 6) or Secondary (Y7-13)
 * Assessment-to-Instruction Framework.
 */
export default function StudentNextStepsModal({ student, onClose }) {
  const tier = student.tier || tierForYearGroup(student.yearGroup);
  const isPrimary = tier === 'primary';
  const frameworks = isPrimary ? PRIMARY_FRAMEWORKS : SECONDARY_FRAMEWORKS;
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');
  const [selectedSkill, setSelectedSkill] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setResults(null);
    setSelectedSkill(null);
    setError('');
    assessmentAPI
      .getAllAssessments()
      .then((list) => {
        if (cancelled) return;
        const mine = (Array.isArray(list) ? list : []).filter(belongsTo(student));
        setResults(isPrimary ? latestPrimaryResults(mine) : latestSecondaryResults(mine));
      })
      .catch((e) => !cancelled && setError(e.message));
    return () => {
      cancelled = true;
    };
  }, [student, isPrimary]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const assessedSkills = results ? SKILL_ORDER.filter((k) => results[k]) : [];
  const activeSkill = selectedSkill || assessedSkills[0];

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
              {isPrimary ? 'Primary' : 'Secondary'} · Assessment to Instruction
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
              {/* One tile per skill; choosing one shows its next steps below */}
              <div>
                {assessedSkills.length > 1 && (
                  <p className="mb-2 text-sm text-slate-600 print:hidden">Choose a skill to see its next steps.</p>
                )}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {SKILL_ORDER.map((skill) => {
                    const r = results[skill];
                    const active = skill === activeSkill;
                    return (
                      <button
                        key={skill}
                        type="button"
                        disabled={!r}
                        aria-pressed={active}
                        onClick={() => setSelectedSkill(skill)}
                        className={`rounded-2xl border p-3 text-center transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                          r
                            ? `${LEVEL_STYLES[r.level]} hover:shadow-md`
                            : 'bg-slate-50 border-slate-200 text-slate-500 cursor-not-allowed'
                        } ${active ? 'ring-2 ring-indigo-500 ring-offset-2 print:ring-0 print:ring-offset-0' : ''}`}
                      >
                        <span className="block text-xs font-bold">{frameworks[skill].title}</span>
                        <span className={`block ${isPrimary ? 'text-lg' : 'text-2xl'} font-black mt-1 whitespace-nowrap`}>
                          {r ? r.level : '—'}
                        </span>
                        {(!r || CEFR_BAND_NAMES[r.level]) && (
                          <span className="block text-xs font-semibold">
                            {r ? CEFR_BAND_NAMES[r.level] : 'Not assessed yet'}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {assessedSkills.length === 0 && (
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-600">
                  No {tier} Reading, Writing, Speaking or Listening results have been saved for this student yet.
                  Once an assessment is submitted with this student selected, their next steps will appear here.
                </div>
              )}

              {/* On screen: the chosen skill. In print: every assessed skill. */}
              {assessedSkills.map((skill) => {
                const { assessment, level } = results[skill];
                const bandName = CEFR_BAND_NAMES[level];
                // Primary totals mean different things per form, so only the band is shown.
                const score = isPrimary ? '' : scoreTextOf(assessment, skill, level);
                return (
                  <div key={skill} className={skill === activeSkill ? '' : 'hidden print:block'}>
                    <NextStepsCard
                      framework={frameworks[skill]}
                      level={level}
                      heading={`${frameworks[skill].title}${bandName ? ` — ${bandName}` : ''}`}
                      meta={[assessment.assessmentType, score, assessment.term, formatDate(assessment.createdAt)]
                        .filter(Boolean)
                        .join(' · ')}
                    />
                  </div>
                );
              })}

              <div className="flex justify-end print:hidden">
                <Link
                  to={`/assessments?tier=${tier}`}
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
