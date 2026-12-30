import React, { useEffect, useRef } from 'react';
import { resourceFormat } from '../services/resourceService';
import { formatBytes } from '../lms/api';

// Full-screen preview dialog, shared by the public page and the admin panel.
export default function ResourcePreview({ resource, url, downloadUrl, onClose }) {
  const closeRef = useRef(null);
  const dialogRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onCloseRef.current();
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const items = dialogRef.current.querySelectorAll('a[href], button, iframe, video, audio');
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, []);

  const { kind, label } = resourceFormat(resource);

  return (
    <div className="fixed inset-0 z-[100] bg-slate-950/75 flex items-center justify-center p-2 sm:p-6" onClick={onClose}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={`Preview: ${resource.title}`}
        className="bg-white rounded-xl shadow-2xl w-full max-w-6xl h-[92vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 sm:px-6 py-3 border-b border-slate-200">
          <div className="min-w-0 flex-1">
            <h2 className="font-bold text-slate-900 truncate">{resource.title}</h2>
            <p className="text-xs text-slate-500">{label} · {formatBytes(resource.file.size)}</p>
          </div>
          <a href={url} target="_blank" rel="noopener noreferrer" className="hidden sm:inline-flex px-3 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50">
            Open in new tab
          </a>
          <a href={downloadUrl} download={resource.file.name} className="px-3 py-2 rounded-lg bg-blue-600 text-sm font-semibold text-white hover:bg-blue-700">
            Download
          </a>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close preview" className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        <div className="flex-1 min-h-0 bg-slate-100 flex items-center justify-center">
          {kind === 'pdf' && <iframe title={resource.title} src={url} className="w-full h-full" />}
          {kind === 'image' && <img src={url} alt={resource.title} className="max-w-full max-h-full object-contain" />}
          {kind === 'audio' && <audio src={url} controls className="w-full max-w-xl px-6" />}
          {kind === 'video' && <video src={url} controls className="max-w-full max-h-full" />}
        </div>
      </div>
    </div>
  );
}
