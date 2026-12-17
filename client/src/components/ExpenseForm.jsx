import { useState } from 'react';
import { todayString } from '../utils/format.js';

const emptyForm = () => ({ title: '', amount: '', category: 'Other', date: todayString() });

function ExpenseForm({ categories, onAdd }) {
  const [form, setForm] = useState(emptyForm());
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Quick client-side checks (the server validates again; never trust only the client)
    if (!form.title.trim()) return setError('Please enter a title.');
    if (!form.amount || Number(form.amount) <= 0) return setError('Amount must be greater than 0.');

    setSubmitting(true);
    try {
      await onAdd({ ...form, amount: Number(form.amount) });
      setForm(emptyForm()); // clear the form after success
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <h2>Add expense</h2>

      <label>
        Title
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="e.g. Lunch at cafe"
          maxLength={100}
        />
      </label>

      <div className="row">
        <label>
          Amount (₹)
          <input
            name="amount"
            type="number"
            min="0.01"
            step="0.01"
            value={form.amount}
            onChange={handleChange}
            placeholder="0.00"
          />
        </label>

        <label>
          Date
          <input name="date" type="date" value={form.date} onChange={handleChange} />
        </label>
      </div>

      <label>
        Category
        <select name="category" value={form.category} onChange={handleChange}>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </label>

      {error && <p className="error" role="alert">{error}</p>}

      <button type="submit" disabled={submitting}>
        {submitting ? 'Adding...' : 'Add expense'}
      </button>
    </form>
  );
}

export default ExpenseForm;
