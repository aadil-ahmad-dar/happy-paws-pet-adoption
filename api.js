
const API_BASE_URL = '/.netlify/functions';

export async function apiRequest(endpoint, options = {}) {
  // Map existing API routes to Netlify Functions
  const functionEndpoint = endpoint.replace(
    /^\/api\/(pets|adoptions)\/?$/,
    '/$1'
  );

  let response;

  try {
    response = await fetch(`${API_BASE_URL}${functionEndpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      }
    });
  } catch {
    throw new Error('Cannot connect to the Netlify backend.');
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
