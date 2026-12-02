import React, { useEffect, useRef, useState } from 'react';

/**
 * Year-group selector used across all Primary assessment forms.
 * One clean, evenly spaced grid instead of a wrapping pill row.
 */

// Display label + year subtitle for each stage value used by the forms
const STAGE_META = {
  FS1: { short: 'FS1', sub: 'Nursery' },
  'FS2 - KG1': { short: 'FS2 - KG1', sub: 'Reception' },
  'KG2 / Year 1': { short: 'KG2', sub: 'Year 1' },
  'KG2 / Year 1 (Phase 4 & 5)': { short: 'KG2', sub: 'Phase 4 & 5' },
  'Grade 1 / Year 2': { short: 'Grade 1', sub: 'Year 2' },
  'Grade 2 / Year 3': { short: 'Grade 2', sub: 'Year 3' },
  'Grade 3 / Year 4': { short: 'Grade 3', sub: 'Year 4' },
  'Grade 4 / Year 5': { short: 'Grade 4', sub: 'Year 5' },
  'Grade 5 / Year 6': { short: 'Grade 5', sub: 'Year 6' },
};

export const PRIMARY_STAGES = [
  'FS1',
  'FS2 - KG1',
  'KG2 / Year 1',
  'Grade 1 / Year 2',
  'Grade 2 / Year 3',
  'Grade 3 / Year 4',
  'Grade 4 / Year 5',
];

const YEAR_FIRST_LABELS = {
  'KG2 / Year 1': 'Year 1 / KG2',
  'KG2 / Year 1 (Phase 4 & 5)': 'Year 1 / KG2 (Phase 4 & 5)',
  'Grade 1 / Year 2': 'Year 2 / Grade 1',
  'Grade 2 / Year 3': 'Year 3 / Grade 2',
  'Grade 3 / Year 4': 'Year 4 / Grade 3',
  'Grade 4 / Year 5': 'Year 5 / Grade 4',
  'Grade 5 / Year 6': 'Year 6 / Grade 5',
};

export function formatYearFirstStage(stage) {
  return YEAR_FIRST_LABELS[stage] || stage;
}

// Full class strings so Tailwind keeps them in the build
const THEMES = {
  emerald: { active: 'bg-emerald-600 border-emerald-600 text-white shadow-md shadow-emerald-600/20', ring: 'focus-visible:ring-emerald-300', accent: 'text-emerald-700' },
  violet: { active: 'bg-violet-600 border-violet-600 text-white shadow-md shadow-violet-600/20', ring: 'focus-visible:ring-violet-300', accent: 'text-violet-700' },
  pink: { active: 'bg-pink-600 border-pink-600 text-white shadow-md shadow-pink-600/20', ring: 'focus-visible:ring-pink-300', accent: 'text-pink-700' },
  cyan: { active: 'bg-cyan-600 border-cyan-600 text-white shadow-md shadow-cyan-600/20', ring: 'focus-visible:ring-cyan-300', accent: 'text-cyan-700' },
  amber: { active: 'bg-amber-500 border-amber-500 text-white shadow-md shadow-amber-500/20', ring: 'focus-visible:ring-amber-300', accent: 'text-amber-700' },
};

const LG_COLS = {
  2: 'lg:grid-cols-2',
  3: 'lg:grid-cols-3',
  4: 'lg:grid-cols-4',
  5: 'lg:grid-cols-5',
  6: 'lg:grid-cols-6',
  7: 'lg:grid-cols-7',
  8: 'lg:grid-cols-8',
};

export default function StageSelector({
  stages = PRIMARY_STAGES,
  value,
  onChange,
  theme = 'emerald',
  labels = {}, // optional per-stage { short, sub } overrides
  subOptions = {}, // optional per-stage { value, onChange, options: [{ key, label }] }
}) {
  const t = THEMES[theme] || THEMES.emerald;
  const [openStage, setOpenStage] = useState(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpenStage(null);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setOpenStage(null);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  return (
    <div ref={containerRef} className="bg-white rounded-2xl border border-slate-200 shadow-xs p-3 sm:p-4">
      <div className="flex items-center justify-between gap-2 mb-3 px-1">
        <span className="text-[11px] font-black uppercase tracking-wider text-slate-500">
          Select year group
        </span>
        <span className={`text-xs font-bold ${t.accent}`}>{formatYearFirstStage(value)}</span>
      </div>
      <div
        role="radiogroup"
        aria-label="Year group"
        className={`grid grid-cols-2 sm:grid-cols-4 ${LG_COLS[stages.length] || 'lg:grid-cols-8'} gap-2`}
      >
        {stages.map((stage) => {
          const meta = labels[stage] || STAGE_META[stage] || { short: stage, sub: '' };
          const active = value === stage;
          const sub = subOptions[stage];
          const isOpen = openStage === stage;

          return (
            <div key={stage} className="relative">
              <button
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => {
                  onChange(stage);
                  if (sub) {
                    setOpenStage((prev) => (prev === stage ? null : stage));
                  } else {
                    setOpenStage(null);
                  }
                }}
                title={stage}
                className={`w-full h-full flex flex-col items-center justify-center text-center px-2 py-2.5 rounded-xl border transition-all duration-150 focus:outline-none focus-visible:ring-4 ${t.ring} ${
                  active
                    ? t.active
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-white hover:border-slate-300 hover:shadow-xs'
                }`}
              >
                {/* Year on top, grade / stage underneath — same bold font and size */}
                {meta.sub && (
                  <span className="text-sm font-black leading-tight">{meta.sub}</span>
                )}
                <span className={`inline-flex items-center gap-1 text-sm font-black leading-tight ${meta.sub ? 'mt-0.5' : ''}`}>
                  <span>{meta.short}</span>
                  {sub && (
                    <svg
                      className={`w-3.5 h-3.5 transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                  )}
                </span>
              </button>

              {sub && isOpen && (
                <div
                  role="menu"
                  className="absolute left-0 sm:left-auto sm:right-0 top-full mt-1.5 w-64 bg-white rounded-xl border border-slate-200 shadow-xl py-1.5 z-40"
                >
                  <div className="px-3 py-1 text-[10px] font-black uppercase tracking-wider text-slate-400 border-b border-slate-100 mb-1">
                    {stage} · Select Part
                  </div>
                  {sub.options.map((opt) => {
                    const isSelected = active && sub.value === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          if (!active) onChange(stage);
                          sub.onChange(opt.key);
                          setOpenStage(null);
                        }}
                        className={`w-full text-left px-3 py-2 text-xs font-bold flex items-center justify-between gap-2 transition-colors ${
                          isSelected
                            ? 'bg-pink-50 text-pink-700'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {isSelected && (
                          <svg className="w-4 h-4 text-pink-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                          </svg>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
