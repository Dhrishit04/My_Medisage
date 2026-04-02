const API_BASE = 'http://localhost:5001/api';

async function request(url, options = {}) {
  const config = {
    headers: {
      'Content-Type': 'application/json',
    },
    ...options,
  };

  if (config.body && typeof config.body === 'object') {
    config.body = JSON.stringify(config.body);
  }

  const res = await fetch(`${API_BASE}${url}`, config);
  const data = await res.json();

  if (!res.ok) {
    const error = new Error(data.error || 'Something went wrong');
    error.status = res.status;
    error.details = data.details;
    throw error;
  }

  return data;
}

// ── Project APIs ────────────────────────────────────────────────
export const projectAPI = {
  list: (page = 1, limit = 10) =>
    request(`/projects?page=${page}&limit=${limit}`),

  get: (id) => request(`/projects/${id}`),

  create: (data) =>
    request('/projects', { method: 'POST', body: data }),

  delete: (id) =>
    request(`/projects/${id}`, { method: 'DELETE' }),
};

// ── Task APIs ───────────────────────────────────────────────────
export const taskAPI = {
  list: (projectId, params = {}) => {
    const searchParams = new URLSearchParams();
    if (params.page) searchParams.set('page', params.page);
    if (params.limit) searchParams.set('limit', params.limit);
    if (params.status) searchParams.set('status', params.status);
    if (params.sort) searchParams.set('sort', params.sort);
    if (params.order) searchParams.set('order', params.order);
    const qs = searchParams.toString();
    return request(`/projects/${projectId}/tasks${qs ? `?${qs}` : ''}`);
  },

  create: (projectId, data) =>
    request(`/projects/${projectId}/tasks`, { method: 'POST', body: data }),

  update: (id, data) =>
    request(`/tasks/${id}`, { method: 'PUT', body: data }),

  delete: (id) =>
    request(`/tasks/${id}`, { method: 'DELETE' }),
};
