// All communication with the backend lives in this one file.
const BASE_URL = '/api/expenses';

// Wrapper around fetch: parses the JSON and turns API errors into
// normal JavaScript errors with a readable message.
async function request(url, options = {}) {
  let response;
  try {
    response = await fetch(url, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
  } catch {
    throw new Error('Cannot reach the server. Is the backend running?');
  }

  const body = await response.json().catch(() => ({}));

  if (!response.ok) {
    // Validation errors come back as a list; show them all.
    const message = body.errors ? body.errors.join('. ') : body.message;
    throw new Error(message || 'Something went wrong');
  }

  return body.data;
}

export const getExpenses = () => request(BASE_URL);
export const getSummary = () => request(`${BASE_URL}/summary`);
export const getCategories = () => request(`${BASE_URL}/categories`);

export const createExpense = (expense) =>
  request(BASE_URL, { method: 'POST', body: JSON.stringify(expense) });

export const deleteExpense = (id) => request(`${BASE_URL}/${id}`, { method: 'DELETE' });
