import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

const SPEAKING_ICON = (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
  </svg>
);

const SPEAKING_DESC = 'comprehension questions with scoring.';

const OPTIONS = [
  {
    id: 'fs1',
    subtitle: 'Stage 1 · Nursery',
    title: 'FS1 Speaking Assessment',
    tag: 'FS1 · Age 3–4',
    desc: SPEAKING_DESC,
    color: 'bg-violet-500',
    lightColor: 'bg-violet-50 text-violet-500 border-violet-200',
    icon: SPEAKING_ICON,
    route: '/assessment/fs1-speaking',
  },
  {
    id: 'fs2',
    subtitle: 'Stage 2 · Reception',
    title: 'FS2 - KG1 Speaking Assessment',
    tag: 'FS2 · KG1 · Age 4–5',
    desc: SPEAKING_DESC,
    color: 'bg-violet-500',
    lightColor: 'bg-violet-50 text-violet-500 border-violet-200',
    icon: SPEAKING_ICON,
    route: '/assessment/fs2-speaking',
  },
  {
    id: 'kg2-year1',
    subtitle: 'Stage 3 · Year 1',
    title: 'Year 1 / KG2 Speaking Assessment',
    tag: 'Year 1 · KG2 · Age 5–6',
    desc: SPEAKING_DESC,
    color: 'bg-violet-500',
    lightColor: 'bg-violet-50 text-violet-500 border-violet-200',
    icon: SPEAKING_ICON,
    route: '/assessment/kg2-speaking',
  },
  {
    id: 'grade1-year2',
    subtitle: 'Stage 4 · Year 2',
    title: 'Year 2 / Grade 1 Speaking Assessment',
    tag: 'Year 2 · Grade 1 · Age 6–7',
    desc: SPEAKING_DESC,
    color: 'bg-violet-500',
    lightColor: 'bg-violet-50 text-violet-500 border-violet-200',
    icon: SPEAKING_ICON,
    route: '/assessment/grade1-speaking',
  },
  {
    id: 'grade2-year3',
    subtitle: 'Stage 5 · Year 3',
    title: 'Year 3 / Grade 2 Speaking Assessment',
    tag: 'Year 3 · Grade 2 · Age 7–8',
    desc: SPEAKING_DESC,
    color: 'bg-violet-500',
    lightColor: 'bg-violet-50 text-violet-500 border-violet-200',
    icon: SPEAKING_ICON,
    route: '/assessment/grade2-speaking',
  },
  {
    id: 'grade3-year4',
    subtitle: 'Stage 6 · Year 4',
    title: 'Year 4 / Grade 3 Speaking Assessment',
    tag: 'Year 4 · Grade 3 · Age 8–9',
    desc: SPEAKING_DESC,
    color: 'bg-violet-500',
    lightColor: 'bg-violet-50 text-violet-500 border-violet-200',
    icon: SPEAKING_ICON,
    route: '/assessment/grade3-speaking',
  },
  {
    id: 'grade4-year5',
    subtitle: 'Stage 7 · Year 5',
    title: 'Year 5 / Grade 4 Speaking Assessment',
    tag: 'Year 5 · Grade 4 · Age 9–10',
    desc: SPEAKING_DESC,
    color: 'bg-violet-500',
    lightColor: 'bg-violet-50 text-violet-500 border-violet-200',
    icon: SPEAKING_ICON,
    route: '/assessment/grade4-speaking',
  },
  {
    id: 'grade5-year6',
    subtitle: 'Stage 8 · Year 6',
    title: 'Year 6 / Grade 5 Speaking Assessment',
    tag: 'Year 6 · Grade 5 · Age 10–11',
    desc: SPEAKING_DESC,
    color: 'bg-violet-500',
    lightColor: 'bg-violet-50 text-violet-500 border-violet-200',
    icon: SPEAKING_ICON,
    route: '/assessment/grade5-speaking',
  },
];

export default function PrimarySpeakingSelector() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const selectedTerm = searchParams.get('term') || 'T1';

  useEffect(() => {
    localStorage.setItem('assessmentSchoolTier', 'primary');
  }, []);

  const handleStartAssessment = (route) => {
    navigate(`${route}?term=${selectedTerm}&tier=primary`);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          <nav className="breadcrumb mb-2 flex items-center gap-2 text-xs font-semibold text-slate-400">
            <button
              onClick={() => navigate('/assessments?tier=primary')}
              className="hover:text-slate-700 transition-colors"
            >
              Assessments
            </button>
            <span className="text-slate-300">/</span>
            <span className="text-slate-700 font-bold">Primary Speaking ({selectedTerm})</span>
          </nav>
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-violet-500"></span>
            <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
              Primary Speaking Assessment
            </h1>
          </div>
          <p className="text-slate-500 text-sm mt-1">
            Select the primary school stage for <span className="font-bold text-violet-600">{selectedTerm}</span> to begin.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-7xl">
          {OPTIONS.map((o) => (
            <button
              key={o.id}
              onClick={() => handleStartAssessment(o.route)}
              className="group text-left bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 overflow-hidden focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"
            >
              {/* Top accent bar */}
              <div className={`h-1.5 ${o.color}`} />

              <div className="p-5 lg:p-6">
                {/* Icon + tag */}
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${o.lightColor}`}>
                    {o.icon}
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-md whitespace-nowrap uppercase tracking-wider">
                    {o.tag}
                  </span>
                </div>

                {/* Title */}
                <div className="mb-1">
                  <h3 className="text-lg font-black text-slate-900 group-hover:text-violet-500 transition-colors leading-snug">
                    {o.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-500 leading-relaxed mb-4 h-10 overflow-hidden">{o.desc}</p>

                {/* CTA */}
                <div className="flex items-center gap-1.5 text-xs font-bold text-violet-500 uppercase tracking-wide">
                  Start {selectedTerm}
                  <svg
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </div>
              </div>
            </button>
          ))}
        </div>

        <button
          onClick={() => navigate('/assessments?tier=primary')}
          className="mt-8 flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-slate-800 transition-colors bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm hover:shadow-md"
        >
          ← Back to Assessments
        </button>
      </div>
    </div>
  );
}

