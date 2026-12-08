import React, { useState, useMemo } from 'react';

const RESOURCES = [
  {
    id: 'a1-a2-grammar-workbook',
    title: 'A1 – A2 Grammar Workbook',
    filename: 'A1 - A2 Grammar workbook (1).pdf',
    category: 'Grammar Workbook',
    level: 'A1 – A2',
    size: '32.9 MB',
    description:
      'Comprehensive grammar workbook covering foundational A1 and A2 CEFR structures, exercises, and practice activities.',
    accent: 'bg-blue-50 text-blue-600 border-blue-200',
  },
  {
    id: 'a1-basic-grammar-sheets-primary',
    title: 'A1 Basic Grammar Sheets (Primary)',
    filename: 'A1 Basic Grammar Sheets (Primary).pdf',
    category: 'Primary Grammar',
    level: 'A1 • Primary',
    size: '1.5 MB',
    description:
      'Printable basic grammar reference and practice sheets tailored for primary EAL and ELL learners.',
    accent: 'bg-emerald-50 text-emerald-600 border-emerald-200',
  },
  {
    id: 'a1-basic-grammar-sheets-primary-copy',
    title: 'A1 Basic Grammar Sheets (Primary) – Set 2',
    filename: 'A1 Basic Grammar Sheets (Primary) (1).pdf',
    category: 'Primary Grammar',
    level: 'A1 • Primary',
    size: '1.5 MB',
    description:
      'Additional copy of the primary A1 basic grammar sheets for classroom distribution and guided practice.',
    accent: 'bg-emerald-50 text-emerald-600 border-emerald-200',
  },
  {
    id: 'context-clue-rules',
    title: 'Context Clue Rules',
    filename: 'Context Clue Rules (1).pdf',
    category: 'Reading & Vocabulary',
    level: 'All Levels',
    size: '130 KB',
    description:
      'Quick-reference guide to context clue strategies that help learners infer unfamiliar vocabulary while reading.',
    accent: 'bg-violet-50 text-violet-600 border-violet-200',
  },
  {
    id: 'eal-scaffolds',
    title: 'EAL Scaffolds',
    filename: 'EAL Scaffolds (1) (2).pdf (1).pdf',
    category: 'Teaching Scaffolds',
    level: 'EAL Support',
    size: '99 KB',
    description:
      'Structured EAL scaffolding templates and language support frames for classroom instruction and assessment.',
    accent: 'bg-amber-50 text-amber-600 border-amber-200',
  },
];

const CATEGORIES = ['All', ...Array.from(new Set(RESOURCES.map((r) => r.category)))];

function getResourceUrl(filename) {
  return `/${encodeURIComponent(filename)}`;
}

export default function Resources() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [previewResource, setPreviewResource] = useState(null);

  const filteredResources = useMemo(() => {
    const q = search.trim().toLowerCase();
    return RESOURCES.filter((item) => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.level.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [search, selectedCategory]);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Page header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <span className="inline-block px-2.5 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold mb-2">
                Teaching &amp; Learning Materials
              </span>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
                Resources
              </h1>
              <p className="text-slate-500 text-sm mt-1">
                Downloadable grammar workbooks, primary sheets, context clue guides, and EAL scaffolds.
              </p>
            </div>
            <div className="text-sm font-semibold text-slate-500">
              {filteredResources.length} {filteredResources.length === 1 ? 'resource' : 'resources'} available
            </div>
          </div>
        </div>
      </div>

      {/* Filters & Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Search & Category Pills */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === category
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <svg
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 100-15 7.5 7.5 0 000 15z" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search resources..."
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
        </div>

        {/* Resource Cards */}
        {filteredResources.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <p className="text-slate-600 font-semibold text-sm">No matching resources found.</p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setSelectedCategory('All');
              }}
              className="mt-3 text-xs font-bold text-blue-600 hover:text-blue-700"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredResources.map((resource) => {
              const fileUrl = getResourceUrl(resource.filename);
              return (
                <div
                  key={resource.id}
                  className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between hover:shadow-md transition-shadow"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="w-11 h-11 rounded-xl bg-rose-50 border border-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                        </svg>
                      </div>
                      <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${resource.accent}`}>
                        {resource.category}
                      </span>
                    </div>

                    <h2 className="text-base font-bold text-slate-900 leading-snug mb-1.5">
                      {resource.title}
                    </h2>
                    <p className="text-xs text-slate-500 leading-relaxed mb-4">
                      {resource.description}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400 pb-4 mb-4 border-b border-slate-100">
                      <span>{resource.level}</span>
                      <span>PDF • {resource.size}</span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setPreviewResource(resource)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        View
                      </button>

                      <a
                        href={fileUrl}
                        download={resource.filename}
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-600 text-xs font-bold transition-colors"
                        title={`Download ${resource.filename}`}
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                        </svg>
                        Download
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* PDF Preview Modal */}
      {previewResource && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4"
          onClick={() => setPreviewResource(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-5xl h-[90vh] sm:h-[85vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 sm:gap-4 px-4 sm:px-5 py-3 border-b border-slate-200 bg-slate-50">
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-bold text-slate-900 truncate">
                  {previewResource.title}
                </h3>
                <p className="text-[11px] text-slate-500 truncate">
                  {previewResource.filename} • {previewResource.size}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={getResourceUrl(previewResource.filename)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 sm:px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold transition-colors"
                >
                  Open
                </a>
                <a
                  href={getResourceUrl(previewResource.filename)}
                  download={previewResource.filename}
                  className="px-2.5 sm:px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-colors"
                >
                  Download
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewResource(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors"
                  aria-label="Close preview"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            <iframe
              title={previewResource.title}
              src={getResourceUrl(previewResource.filename)}
              className="w-full flex-1 bg-slate-100"
            />
          </div>
        </div>
      )}
    </div>
  );
}
