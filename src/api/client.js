const BASE_URL = 'http://localhost:8000/api/v1';

async function request(endpoint, options = {}) {
  const token = localStorage.getItem('access_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...options.headers,
  };

  try {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (res.status === 204) {
      return null;
    }

    const data = await res.json();
    if (!res.ok) {
      const errorMsg = data?.detail || 'Request failed';
      throw new Error(errorMsg);
    }
    return data;
  } catch (err) {
    console.error(`API Error [${endpoint}]:`, err.message);
    throw err;
  }
}

export const api = {
  auth: {
    register: (body) => request('/auth/register', { method: 'POST', body: JSON.stringify(body) }),
    login: (body) => request('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
    me: () => request('/auth/me'),
    updateProfile: (body) => request('/auth/profile', { method: 'PUT', body: JSON.stringify(body) }),
    updatePreferences: (body) => request('/auth/preferences', { method: 'PUT', body: JSON.stringify(body) }),
  },
  trips: {
    list: (status) => request(status ? `/trips?status_filter=${status}` : '/trips'),
    create: (body) => request('/trips', { method: 'POST', body: JSON.stringify(body) }),
    get: (id) => request(`/trips/${id}`),
    update: (id, body) => request(`/trips/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
    delete: (id) => request(`/trips/${id}`, { method: 'DELETE' }),
    rate: (id, score) => request(`/trips/${id}/rating`, { method: 'POST', body: JSON.stringify({ score, review: null }) }),
    getRating: (id) => request(`/trips/${id}/rating`),
  },
  itinerary: {
    addItem: (tripId, body) => request(`/trips/${tripId}/items`, { method: 'POST', body: JSON.stringify(body) }),
    updateItem: (tripId, itemId, body) => request(`/trips/${tripId}/items/${itemId}`, { method: 'PATCH', body: JSON.stringify(body) }),
    deleteItem: (tripId, itemId) => request(`/trips/${tripId}/items/${itemId}`, { method: 'DELETE' }),
  },
  expenses: {
    list: (tripId) => request(`/trips/${tripId}/expenses`),
    log: (tripId, body) => request(`/trips/${tripId}/expenses`, { method: 'POST', body: JSON.stringify(body) }),
    delete: (tripId, expId) => request(`/trips/${tripId}/expenses/${expId}`, { method: 'DELETE' }),
    syncOffline: (tripId, expenses) => request(`/trips/${tripId}/expenses/sync`, { method: 'POST', body: JSON.stringify({ expenses }) }),
    getBudgetSummary: (tripId) => request(`/trips/${tripId}/expenses/budget/summary`),
  },
  places: {
    autocompleteCities: (q) => request(`/places/cities/autocomplete?q=${encodeURIComponent(q || '')}`),
    getCityDetails: (destination) => request(`/places/cities/details?destination=${encodeURIComponent(destination)}`),
    search: (q, destination) => request(`/places/search?q=${encodeURIComponent(q)}${destination ? `&destination=${encodeURIComponent(destination)}` : ''}`),
    nearby: (destination, category) => request(`/places/nearby?destination=${encodeURIComponent(destination)}${category ? `&category=${category}` : ''}`),
  },
  discovery: {
    getWeather: (destination, start_date, end_date) => request(`/discovery/weather?destination=${encodeURIComponent(destination)}&start_date=${start_date}&end_date=${end_date}`),
    getEvents: (destination, start_date, end_date) => request(`/discovery/events?destination=${encodeURIComponent(destination)}&start_date=${start_date}&end_date=${end_date}`),
    convertCurrency: (amount, from_curr = 'USD', to_curr = 'JPY') => request(`/discovery/currency/convert?amount=${amount}&from_currency=${encodeURIComponent(from_curr)}&to_currency=${encodeURIComponent(to_curr)}`),
    translate: (text, target_language) => request('/discovery/translate', { method: 'POST', body: JSON.stringify({ text, target_language }) }),
  }
};
