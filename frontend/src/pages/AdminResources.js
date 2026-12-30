import React, { useCallback, useEffect, useRef, useState } from 'react';
import { toast } from 'react-toastify';
import ResourcePreview from '../components/ResourcePreview';
import { errorMessage, formatBytes, formatDate } from '../lms/api';
import { canPreview, resourceAdminAPI, resourceFileUrl, resourceFormat } from '../services/resourceService';

const inputCls = 'mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500';
const labelCls = 'block text-sm font-semibold text-slate-700';
const primaryBtn = 'rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60';
const secondaryBtn = 'rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-60';

const titleFromFile = (name) => name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 140);

function ResourceForm({ resource, resources, limits, onClose, onSaved }) {
  const [form, setForm] = useState({
    title: resource?.title || '',
    description: resource?.description || '',
    category: resource?.category || '',
    level: resource?.level || '',
    featured: resource?.featured || false,
  });
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(null);
  const [saving, setSaving] = useState(false);
  const [dragging, setDragging] = useState(false);
  const fileInput = useRef(null);
  const uploaded = useRef(null); // { file, id }: a retry after a failed save does not upload again
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const pickFile = (picked) => {
    if (!picked || saving) return;
    const ext = picked.name.split('.').pop().toLowerCase();
    if (!limits.extensions.includes(ext)) { toast.error(`This file type is not supported. Use: ${limits.extensions.join(', ')}`); return; }
    if (picked.size > limits.maxBytes) { toast.error(`This file is too large. The limit is ${formatBytes(limits.maxBytes)}.`); return; }
    if (!picked.size) { toast.error('This file is empty.'); return; }
    setFile(picked);
    setForm((f) => ({ ...f, title: f.title || titleFromFile(picked.name) }));
  };

  const save = async (status) => {
    if (!resource && !file) { toast.error('Please choose a file'); return; }
    if (!form.title.trim() || !form.category.trim()) { toast.error('Please add a title and a category'); return; }
    setSaving(true);
    try {
      const data = { ...form, status };
      if (file) {
        if (uploaded.current?.file !== file) {
          setProgress(0);
          uploaded.current = { file, id: (await resourceAdminAPI.upload(file, setProgress)).id };
        }
        data.fileId = uploaded.current.id;
      }
      const saved = resource ? await resourceAdminAPI.update(resource._id, data) : await resourceAdminAPI.create(data);
      toast.success(status === 'published' ? 'Resource is live on the website' : 'Draft saved');
      onSaved(saved);
    } catch (e) {
      toast.error(errorMessage(e, 'Could not save the resource'));
      setSaving(false);
      setProgress(null);
    }
  };

  const unique = (key) => [...new Set(resources.map((r) => r[key]))].sort();
  const current = file ? { name: file.name, size: file.size } : resource?.file;

  return (
    <form onSubmit={(e) => { e.preventDefault(); save('published'); }} className="rounded-3xl border border-slate-200 bg-white p-6 lg:p-8">
      <h3 className="text-xl font-bold text-slate-900">{resource ? 'Edit resource' : 'Upload resource'}</h3>
      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <div>
          <span className={labelCls}>File</span>
          <button
            type="button"
            disabled={saving}
            onClick={() => fileInput.current.click()}
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => { e.preventDefault(); setDragging(false); pickFile(e.dataTransfer.files[0]); }}
            className={`mt-1.5 flex min-h-[13rem] w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center ${dragging ? 'border-indigo-500 bg-indigo-50' : 'border-slate-300 bg-slate-50 hover:border-indigo-400'}`}
          >
            {current ? (
              <>
                <span className="max-w-full break-words font-bold text-slate-900">{current.name}</span>
                <span className="mt-1 text-sm text-slate-500">{formatBytes(current.size)}</span>
                <span className="mt-4 text-sm font-bold text-indigo-600">Choose a different file</span>
              </>
            ) : (
              <>
                <span className="font-bold text-slate-900">Drop a file here, or click to choose</span>
                <span className="mt-2 text-sm text-slate-500">PDF, Word, PowerPoint, Excel, image, audio, video or ZIP, up to {formatBytes(limits.maxBytes)}</span>
              </>
            )}
          </button>
          <input ref={fileInput} type="file" className="hidden" data-testid="resource-file" accept={limits.extensions.map((x) => `.${x}`).join(',')}
            onChange={(e) => { pickFile(e.target.files[0]); e.target.value = ''; }} />
          {progress !== null && (
            <div className="mt-4" role="status">
              <div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full bg-indigo-600 transition-all" style={{ width: `${progress}%` }} /></div>
              <p className="mt-1.5 text-xs text-slate-500">{progress < 100 ? `Uploading ${progress}%` : 'Saving…'}</p>
            </div>
          )}
        </div>

        <div className="space-y-5">
          <label className={labelCls}>Title
            <input className={inputCls} value={form.title} onChange={set('title')} maxLength={140} required />
          </label>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className={labelCls}>Category
              <input className={inputCls} value={form.category} onChange={set('category')} maxLength={60} list="resource-categories" placeholder="Pick one or type a new one" required />
            </label>
            <label className={labelCls}>Level
              <input className={inputCls} value={form.level} onChange={set('level')} maxLength={40} list="resource-levels" placeholder="All Levels" />
            </label>
            <datalist id="resource-categories">{unique('category').map((c) => <option key={c} value={c} />)}</datalist>
            <datalist id="resource-levels">{unique('level').map((l) => <option key={l} value={l} />)}</datalist>
          </div>
          <label className={labelCls}>Description
            <textarea className={inputCls} rows={4} value={form.description} onChange={set('description')} maxLength={600} />
          </label>
          <label className="flex items-center gap-3 text-sm font-semibold text-slate-700">
            <input type="checkbox" className="h-4 w-4 accent-indigo-600" checked={form.featured} onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))} />
            Feature at the top of the page
          </label>
        </div>
      </div>
      <div className="mt-8 flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-6">
        <button type="button" onClick={onClose} disabled={saving} className={secondaryBtn}>Cancel</button>
        <button type="button" onClick={() => save('draft')} disabled={saving} className={secondaryBtn}>{resource?.status === 'published' ? 'Unpublish and save' : 'Save as draft'}</button>
        <button type="submit" disabled={saving} className={primaryBtn}>{saving ? 'Saving…' : resource?.status === 'published' ? 'Save changes' : 'Publish'}</button>
      </div>
    </form>
  );
}

export default function AdminResources() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(null); // null | 'new' | resource
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [busyId, setBusyId] = useState(null);
  const [preview, setPreview] = useState(null); // { resource, url, blob }

  const load = useCallback(() => {
    setError('');
    resourceAdminAPI.list().then(setData).catch((e) => setError(errorMessage(e, 'Could not load resources')));
  }, []);
  useEffect(load, [load]);

  if (error) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center">
        <p className="font-bold text-slate-900">Resources could not be loaded</p>
        <p className="mt-1 text-sm text-slate-500">{error}</p>
        <button onClick={load} className={`${primaryBtn} mt-5`}>Try again</button>
      </div>
    );
  }
  if (!data) return <p className="py-20 text-center text-slate-500" role="status">Loading resources…</p>;

  const { resources, limits } = data;

  if (editing) {
    return (
      <ResourceForm
        resource={editing === 'new' ? null : editing}
        resources={resources}
        limits={limits}
        onClose={() => setEditing(null)}
        onSaved={() => { setEditing(null); load(); }}
      />
    );
  }

  const run = async (resource, action, message) => {
    setBusyId(resource._id);
    try {
      await action();
      toast.success(message);
      load();
    } catch (e) {
      toast.error(errorMessage(e));
    } finally {
      setBusyId(null);
    }
  };
  const togglePublish = (r) => {
    const status = r.status === 'published' ? 'draft' : 'published';
    run(r, () => resourceAdminAPI.update(r._id, { status }), status === 'published' ? 'Resource is live on the website' : 'Resource is now hidden from the website');
  };
  const remove = (r) => {
    if (!window.confirm(`Delete "${r.title}"? This cannot be undone.`)) return;
    run(r, () => resourceAdminAPI.remove(r._id), 'Resource deleted');
  };
  const openPreview = async (r) => {
    if (r.file.staticPath) { setPreview({ resource: r, url: resourceFileUrl(r) }); return; }
    setBusyId(r._id);
    try {
      setPreview({ resource: r, url: URL.createObjectURL(await resourceAdminAPI.fileBlob(r)), blob: true });
    } catch (e) {
      toast.error('Could not open the file');
    } finally {
      setBusyId(null);
    }
  };
  const closePreview = () => {
    if (preview.blob) URL.revokeObjectURL(preview.url);
    setPreview(null);
  };

  const published = resources.filter((r) => r.status === 'published').length;
  const q = search.trim().toLowerCase();
  const shown = resources.filter((r) => (filter === 'all' || r.status === filter) && (!q || `${r.title} ${r.category} ${r.level}`.toLowerCase().includes(q)));
  const linkBtn = 'rounded-lg px-2.5 py-1.5 text-sm font-semibold disabled:opacity-50';

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
        <div className="mr-auto">
          <h2 className="text-2xl font-bold text-slate-900">Resources</h2>
          <p className="mt-1 text-slate-500">
            Files shown on the public <a href="/resources" target="_blank" rel="noopener noreferrer" className="font-semibold text-indigo-600 hover:underline">resources page</a>
          </p>
        </div>
        <button onClick={() => setEditing('new')} className={primaryBtn}>Upload resource</button>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-5 md:flex-row md:items-center">
          <div className="flex flex-wrap gap-2">
            {[['all', 'All', resources.length], ['published', 'Published', published], ['draft', 'Drafts', resources.length - published]].map(([id, label, n]) => (
              <button key={id} onClick={() => setFilter(id)} aria-pressed={filter === id}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold ${filter === id ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>
                {label} ({n})
              </button>
            ))}
          </div>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search resources" aria-label="Search resources"
            className="w-full rounded-xl border border-slate-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 md:ml-auto md:w-64" />
        </div>

        {shown.length === 0 ? (
          <p className="p-14 text-center text-slate-500">{resources.length ? 'No resources match.' : 'No resources yet. Upload your first file.'}</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {shown.map((r) => {
              const f = resourceFormat(r);
              const busy = busyId === r._id;
              return (
                <li key={r._id} className="flex flex-col gap-4 p-5 xl:flex-row xl:items-center">
                  <div className="flex min-w-0 flex-1 items-start gap-4">
                    <span className={`flex h-11 w-14 shrink-0 items-center justify-center rounded-lg text-xs font-bold uppercase ${f.tint}`}>{r.file.ext}</span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="break-words font-bold text-slate-900">{r.title}</p>
                        <span className={`rounded px-2 py-0.5 text-xs font-semibold ${r.status === 'published' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'}`}>{r.status === 'published' ? 'Published' : 'Draft'}</span>
                        {r.featured && <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">Featured</span>}
                      </div>
                      <p className="mt-1 text-sm text-slate-500">{r.category} · {r.level} · {formatBytes(r.file.size)} · Added {formatDate(r.createdAt)}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {canPreview(r) && <button disabled={busy} onClick={() => openPreview(r)} className={`${linkBtn} text-slate-600 hover:bg-slate-100`}>Preview</button>}
                    <button disabled={busy} onClick={() => setEditing(r)} className={`${linkBtn} text-indigo-600 hover:bg-indigo-50`}>Edit</button>
                    <button disabled={busy} onClick={() => togglePublish(r)} className={`${linkBtn} text-slate-600 hover:bg-slate-100`}>{r.status === 'published' ? 'Unpublish' : 'Publish'}</button>
                    <button disabled={busy} onClick={() => remove(r)} className={`${linkBtn} text-rose-600 hover:bg-rose-50`}>Delete</button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {preview && <ResourcePreview resource={preview.resource} url={preview.url} downloadUrl={preview.url} onClose={closePreview} />}
    </div>
  );
}
