/**
 * API client for the Spring backend.
 * Update API_BASE when your backend is running.
 */

const API_BASE = import.meta.env.VITE_API_URL || '/api';

async function request(method, path, options = {}) {
  const url = `${API_BASE}${path}`;
  const config = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  const res = await fetch(url, config);
  if (!res.ok) {
    const text = await res.text();
    let message = text;
    try {
      const json = JSON.parse(text);
      message = json.message || json.error || text;
    } catch {}
    throw new Error(message || `Request failed: ${res.status}`);
  }

  const contentType = res.headers.get('content-type');
  if (contentType?.includes('application/json')) {
    return res.json();
  }
  return res.text();
}

export function listVideos() {
  // Backend: GET /api/videos
  return request('GET', '/videos').catch(() => []);
}

export function getVideo(id) {
  return request('GET', `/videos/${id}`);
}

export async function uploadVideo(file) {
  const formData = new FormData();
  formData.append('file', file);

  const url = `${API_BASE}/videos/upload`;
  const res = await fetch(url, {
    method: 'POST',
    body: formData,
    headers: {}, // no Content-Type - browser sets multipart boundary
  });

  if (!res.ok) {
    const text = await res.text();
    let message = text;
    try {
      const json = JSON.parse(text);
      message = json.message || json.error || text;
    } catch {}
    throw new Error(message || `Upload failed: ${res.status}`);
  }

  return res.json();
}
