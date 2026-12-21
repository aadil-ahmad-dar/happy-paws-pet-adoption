const API_BASE_URL = (
  import.meta.env.VITE_API_URL ||
  'https://pet-adoption-qmia.onrender.com'
).replace(/\/+$/, '');

export async function apiRequest(endpoint, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      }
    });
  } catch {
    throw new Error('Cannot connect to the backend. Check the API URL, internet connection and CORS settings.');
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error('The server returned an invalid response.');
  }

  if (!response.ok) {
    throw new Error(data.message || `Server error: ${response.status}`);
  }
  return data;
}
