import axios from 'axios';
import { API_BASE_URL, authAPI } from './authService';

// Public calls use plain axios: authAPI redirects visitors to the login page on a 401.
export const fetchResources = () =>
  axios.get(`${API_BASE_URL}/resources`).then((r) => {
    if (!Array.isArray(r.data?.resources)) throw new Error('Unexpected response from the server');
    return r.data.resources;
  });

// Starter files ship with the website; uploaded files are streamed by the API.
export const resourceFileUrl = (resource, { download = false } = {}) => {
  if (resource.file.staticPath) return resource.file.staticPath;
  const params = new URLSearchParams({ v: resource.file.version });
  if (download) params.set('download', '1');
  return `${API_BASE_URL}/resources/${resource._id}/file?${params}`;
};

export const resourceAdminAPI = {
  list: () => authAPI.get('/resources/admin').then((r) => r.data),
  create: (data) => authAPI.post('/resources/admin', data).then((r) => r.data.resource),
  update: (id, data) => authAPI.put(`/resources/admin/${id}`, data).then((r) => r.data.resource),
  remove: (id) => authAPI.delete(`/resources/admin/${id}`),
  upload: (file, onProgress) =>
    authAPI
      .post('/resources/admin/files', file, {
        params: { name: file.name },
        headers: { 'Content-Type': 'application/octet-stream' },
        onUploadProgress: (e) => e.total && onProgress(Math.round((e.loaded / e.total) * 100)),
      })
      .then((r) => r.data.file),
  // Drafts are not public, so the admin preview is fetched with the admin token.
  fileBlob: (resource) =>
    authAPI.get(`/resources/admin/${resource._id}/file`, { responseType: 'blob' }).then((r) => r.data),
};

const FORMATS = {
  pdf: { label: 'PDF', group: 'PDF', color: 'bg-rose-600', tint: 'bg-rose-50 text-rose-700' },
  word: { label: 'Word', group: 'Document', color: 'bg-blue-600', tint: 'bg-blue-50 text-blue-700' },
  slides: { label: 'PowerPoint', group: 'Presentation', color: 'bg-orange-600', tint: 'bg-orange-50 text-orange-700' },
  sheet: { label: 'Excel', group: 'Spreadsheet', color: 'bg-emerald-600', tint: 'bg-emerald-50 text-emerald-700' },
  image: { label: 'Image', group: 'Image', color: 'bg-violet-600', tint: 'bg-violet-50 text-violet-700' },
  audio: { label: 'Audio', group: 'Audio', color: 'bg-amber-600', tint: 'bg-amber-50 text-amber-800' },
  video: { label: 'Video', group: 'Video', color: 'bg-indigo-600', tint: 'bg-indigo-50 text-indigo-700' },
  file: { label: 'File', group: 'Other', color: 'bg-slate-600', tint: 'bg-slate-100 text-slate-700' },
};
const EXT_FORMAT = {
  pdf: 'pdf', doc: 'word', docx: 'word', ppt: 'slides', pptx: 'slides', xls: 'sheet', xlsx: 'sheet',
  png: 'image', jpg: 'image', jpeg: 'image', webp: 'image', mp3: 'audio', mp4: 'video',
};
export const resourceFormat = (resource) => {
  const kind = EXT_FORMAT[resource.file.ext] || 'file';
  return { kind, ...FORMATS[kind] };
};
export const canPreview = (resource) => ['pdf', 'image', 'audio', 'video'].includes(resourceFormat(resource).kind);
