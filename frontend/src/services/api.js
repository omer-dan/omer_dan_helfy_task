// same machine that served the page, so it works on localhost and from a phone
const BASE_URL = `http://${window.location.hostname}:4000/api/tasks`;

async function request(url, options = {}) {
  let res;
  try {
    res = await fetch(url, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
  } catch {
    throw new Error("Can't reach the server. Is the backend running?");
  }

  if (res.status === 204) return null;

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(data?.error || `Request failed (${res.status})`);
  }
  return data;
}

export const getTasks = () => request(BASE_URL);

export const createTask = task =>
  request(BASE_URL, { method: 'POST', body: JSON.stringify(task) });

export const updateTask = (id, changes) =>
  request(`${BASE_URL}/${id}`, { method: 'PUT', body: JSON.stringify(changes) });

export const deleteTask = id => request(`${BASE_URL}/${id}`, { method: 'DELETE' });

export const toggleTask = id => request(`${BASE_URL}/${id}/toggle`, { method: 'PATCH' });
