const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

async function request(path, options = {}) {
  const url = `${API_BASE}${path}`;
  const res = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }

  if (!res.ok) {
    const err = new Error(data?.error || 'Something went wrong. Please try again.');
    err.status = res.status;
    err.code = data?.code || null;
    err.data = data;
    throw err;
  }

  return data;
}

export const api = {
  health() {
    return request('/api/health');
  },
  createGift(payload) {
    return request('/api/gifts', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
  getGift(id) {
    return request(`/api/gifts/${encodeURIComponent(id)}`);
  },
  getShareMeta(id) {
    return request(`/api/gifts/${encodeURIComponent(id)}/share-meta`);
  },
  revealGift(id) {
    return request(`/api/gifts/${encodeURIComponent(id)}/reveal`, {
      method: 'POST',
    });
  },
  claimGift(id) {
    return request(`/api/gifts/${encodeURIComponent(id)}/claim`, {
      method: 'POST',
    });
  },
  sendEmail(id, recipientEmail) {
    return request(`/api/gifts/${encodeURIComponent(id)}/send-email`, {
      method: 'POST',
      body: JSON.stringify({ recipientEmail }),
    });
  },
};
