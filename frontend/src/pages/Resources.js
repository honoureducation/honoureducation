import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ResourcePreview from '../components/ResourcePreview';
import { formatBytes, formatDate } from '../lms/api';
import { canPreview, fetchResources, resourceFileUrl, resourceFormat } from '../services/resourceService';

const SORTS = {
  newest: { label: 'Newest first', fn: (a, b) => new Date(b.createdAt) - new Date(a.createdAt) },
  title: { label: 'Title A–Z', fn: (a, b) => a.title.localeCompare(b.title) },
};

const ICONS = {
  search: 'M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 100-15 7.5 7.5 0 000 15z',
  eye: 'M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178zM15 12a3 3 0 11-6 0 3 3 0 016 0z',
  download: 'M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3',
  grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  list: 'M4 6h16M4 12h16M4 18h16',
};

const Icon = ({ name, className = 'w-4 h-4' }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d={ICONS[name]} />
  </svg>
);

const countBy = (items, get) => {
  const counts = new Map();
  items.forEach((i) => counts.set(get(i), (counts.get(get(i)) || 0) + 1));
  return [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0]));
};

function FormatTile({ resource, className = 'w-12 h-14' }) {
  const f = resourceFormat(resource);
  return (
    <span className={`relative shrink-0 rounded-md border border-slate-200 bg-white flex flex-col justify-end overflow-hidden ${className}`} aria-hidden="true">
      <span className="absolute inset-x-2 top-2.5 space-y-1">
        <span className="block h-0.5 rounded bg-slate-300" />
        <span className="block h-0.5 rounded bg-slate-200" />
        <span className="block h-0.5 w-2/3 rounded bg-slate-200" />
      </span>
      <span className={`${f.color} text-white text-[10px] font-bold text-center py-0.5 uppercase`}>{resource.file.ext}</span>
    </span>
  );
}

function Actions({ resource, onPreview, compact }) {
  const base = 'inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2';
  const preview = canPreview(resource);
  return (
    <div className={`flex gap-2 ${compact ? '' : 'w-full'}`}>
      {preview && (
        <button type="button" onClick={() => onPreview(resource)} aria-label={`Preview ${resource.title}`}
          className={`${base} flex-1 border border-slate-300 bg-white text-slate-700 hover:bg-slate-50`}>
          <Icon name="eye" /> Preview
        </button>
      )}
      <a href={resourceFileUrl(resource, { download: true })} download={resource.file.name} aria-label={`Download ${resource.title}`}
        className={`${base} flex-1 bg-blue-600 text-white hover:bg-blue-700`}>
        <Icon name="download" /> Download
      </a>
    </div>
  );
}

const Meta = ({ resource }) => (
  <>{resourceFormat(resource).label} · {formatBytes(resource.file.size)} · Added {formatDate(resource.createdAt)}</>
);

const FeaturedBadge = () => (
  <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">Featured</span>
);

function GridCard({ resource, onPreview }) {
  return (
    <li className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-lg hover:shadow-slate-900/5">
      <div className="flex gap-4">
        <FormatTile resource={resource} />
        <div className="min-w-0">
          <p className="text-xs font-semibold text-blue-700">{resource.category}</p>
          <h3 className="mt-1 font-bold leading-snug text-slate-900 break-words">{resource.title}</h3>
        </div>
      </div>
      {resource.description && <p className="mt-4 text-sm leading-relaxed text-slate-600 line-clamp-3">{resource.description}</p>}
      <div className="mt-auto pt-5">
        <div className="flex flex-wrap gap-2">
          <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">{resource.level}</span>
          {resource.featured && <FeaturedBadge />}
        </div>
        <p className="mt-3 mb-4 text-xs text-slate-500"><Meta resource={resource} /></p>
        <Actions resource={resource} onPreview={onPreview} />
      </div>
    </li>
  );
}

function ListRow({ resource, onPreview }) {
  return (
    <li className="flex flex-col gap-4 p-5 md:flex-row md:items-center">
      <div className="flex min-w-0 flex-1 gap-4">
        <FormatTile resource={resource} />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-bold text-slate-900 break-words">{resource.title}</h3>
            {resource.featured && <FeaturedBadge />}
          </div>
          <p className="mt-0.5 text-sm text-slate-600 line-clamp-1">{resource.description}</p>
          <p className="mt-1.5 text-xs text-slate-500">{resource.category} · {resource.level} · <Meta resource={resource} /></p>
        </div>
      </div>
      <Actions resource={resource} onPreview={onPreview} compact />
    </li>
  );
}

function FilterGroup({ title, name, options, value, onChange, total }) {
  return (
    <fieldset>
      <legend className="text-sm font-bold text-slate-900">{title}</legend>
      <div className="mt-2 space-y-0.5">
        {[['', total], ...options].map(([option, count]) => (
          <label key={option || 'all'} className={`flex cursor-pointer items-center gap-3 rounded-lg px-2.5 py-2 text-sm focus-within:ring-2 focus-within:ring-blue-500 ${value === option ? 'bg-blue-50 font-semibold text-blue-800' : 'text-slate-600 hover:bg-slate-100'}`}>
            <input type="radio" name={name} className="sr-only" checked={value === option} onChange={() => onChange(option)} />
            <span className="min-w-0 flex-1 break-words">{option || 'All'}</span>
            <span className="text-xs tabular-nums text-slate-500">{count}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const Notice = ({ title, text, action, onAction }) => (
  <div className="rounded-xl border border-slate-200 bg-white px-6 py-16 text-center">
    <h3 className="text-lg font-bold text-slate-900">{title}</h3>
    <p className="mx-auto mt-2 max-w-md text-slate-600">{text}</p>
    {action && <button type="button" onClick={onAction} className="mt-6 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">{action}</button>}
  </div>
);

export default function Resources() {
  const [resources, setResources] = useState(null);
  const [failed, setFailed] = useState(false);
  const [preview, setPreview] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  // Filters live in the URL so a filtered view can be bookmarked or shared.
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const category = params.get('category') || '';
  const level = params.get('level') || '';
  const format = params.get('format') || '';
  const sort = SORTS[params.get('sort')] ? params.get('sort') : 'newest';
  const view = params.get('view') === 'list' ? 'list' : 'grid';
  const setParam = (key, value) =>
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      if (value) next.set(key, value); else next.delete(key);
      return next;
    }, { replace: true });
  const clearFilters = () =>
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      ['q', 'category', 'level', 'format'].forEach((k) => next.delete(k));
      return next;
    }, { replace: true });

  const load = useCallback(() => {
    setFailed(false);
    setResources(null);
    fetchResources().then(setResources).catch(() => setFailed(true));
  }, []);
  useEffect(load, [load]);

  const all = useMemo(() => resources || [], [resources]);
  const categories = useMemo(() => countBy(all, (r) => r.category), [all]);
  const levels = useMemo(() => countBy(all, (r) => r.level), [all]);
  const formats = useMemo(() => countBy(all, (r) => resourceFormat(r).group), [all]);

  const shown = useMemo(() => {
    const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return all
      .filter((r) => {
        const text = `${r.title} ${r.description} ${r.category} ${r.level}`.toLowerCase();
        return (!category || r.category === category)
          && (!level || r.level === level)
          && (!format || resourceFormat(r).group === format)
          && words.every((w) => text.includes(w));
      })
      .sort((a, b) => Number(b.featured) - Number(a.featured) || SORTS[sort].fn(a, b));
  }, [all, q, category, level, format, sort]);

  const activeCount = [category, level, format].filter(Boolean).length;
  const filtering = activeCount > 0 || !!q.trim();

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <h1 className="max-w-3xl text-4xl sm:text-5xl font-black tracking-tight">Resource library</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-300">
            Workbooks, grammar sheets and EAL scaffolds from Honour Education, ready to print or use in class.
          </p>
          <div className="relative mt-8 max-w-2xl">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"><Icon name="search" className="w-5 h-5" /></span>
            <input
              type="search"
              value={q}
              onChange={(e) => setParam('q', e.target.value)}
              placeholder="Search by title, topic or level"
              aria-label="Search resources"
              className="w-full rounded-xl border-0 bg-white py-4 pl-12 pr-4 text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-4 focus:ring-blue-500/50"
            />
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:grid lg:grid-cols-[15rem_1fr] lg:gap-10">
        <aside aria-label="Filter resources" className="mb-6 lg:mb-0">
          <button type="button" onClick={() => setShowFilters((s) => !s)} aria-expanded={showFilters}
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 lg:hidden">
            {showFilters ? 'Hide filters' : `Filters${activeCount ? ` (${activeCount})` : ''}`}
          </button>
          <div className={`${showFilters ? 'block' : 'hidden'} mt-4 space-y-7 lg:sticky lg:top-24 lg:mt-0 lg:block`}>
            <FilterGroup title="Category" name="category" options={categories} total={all.length} value={category} onChange={(v) => setParam('category', v)} />
            <FilterGroup title="Level" name="level" options={levels} total={all.length} value={level} onChange={(v) => setParam('level', v)} />
            {formats.length > 1 && <FilterGroup title="Format" name="format" options={formats} total={all.length} value={format} onChange={(v) => setParam('format', v)} />}
          </div>
        </aside>

        <section aria-label="Resources" className="min-w-0">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <p className="mr-auto text-sm text-slate-600" role="status">
              {resources && <><strong className="text-slate-900">{shown.length}</strong> {shown.length === 1 ? 'resource' : 'resources'}</>}
              {filtering && <button type="button" onClick={clearFilters} className="ml-3 font-semibold text-blue-700 hover:underline">Clear filters</button>}
            </p>
            <select value={sort} onChange={(e) => setParam('sort', e.target.value === 'newest' ? '' : e.target.value)} aria-label="Sort resources"
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
              {Object.entries(SORTS).map(([id, s]) => <option key={id} value={id}>{s.label}</option>)}
            </select>
            <div className="flex overflow-hidden rounded-lg border border-slate-300 bg-white">
              {['grid', 'list'].map((v) => (
                <button key={v} type="button" onClick={() => setParam('view', v === 'list' ? 'list' : '')} aria-label={`${v === 'grid' ? 'Grid' : 'List'} view`} aria-pressed={view === v}
                  className={`p-2.5 ${view === v ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-50'}`}>
                  <Icon name={v} />
                </button>
              ))}
            </div>
          </div>

          {failed ? (
            <Notice title="Resources could not be loaded" text="Please check your connection and try again." action="Try again" onAction={load} />
          ) : !resources ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3" aria-label="Loading resources">
              {[0, 1, 2].map((i) => <div key={i} className="h-72 animate-pulse rounded-xl border border-slate-200 bg-white" />)}
            </div>
          ) : all.length === 0 ? (
            <Notice title="No resources yet" text="New teaching materials will appear here once they are published." />
          ) : shown.length === 0 ? (
            <Notice title="No resources match" text="Try a different search, or clear the filters to see everything." action="Clear filters" onAction={clearFilters} />
          ) : view === 'grid' ? (
            <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {shown.map((r) => <GridCard key={r._id} resource={r} onPreview={setPreview} />)}
            </ul>
          ) : (
            <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
              {shown.map((r) => <ListRow key={r._id} resource={r} onPreview={setPreview} />)}
            </ul>
          )}

          <div className="mt-10 flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-bold text-slate-900">Looking for something else?</h2>
              <p className="mt-1 text-sm text-slate-600">Tell us what you need for your classroom.</p>
            </div>
            <Link to="/contact" className="shrink-0 rounded-lg border border-slate-300 px-5 py-2.5 text-center text-sm font-semibold text-slate-700 hover:bg-slate-50">Contact us</Link>
          </div>
        </section>
      </div>

      {preview && (
        <ResourcePreview resource={preview} url={resourceFileUrl(preview)} downloadUrl={resourceFileUrl(preview, { download: true })} onClose={() => setPreview(null)} />
      )}
    </div>
  );
}
