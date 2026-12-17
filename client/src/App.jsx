import { useState, useEffect } from 'react';
import * as api from './api/expenseApi.js';
import ExpenseForm from './components/ExpenseForm.jsx';
import ExpenseList from './components/ExpenseList.jsx';
import Summary from './components/Summary.jsx';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState({ total: 0, byCategory: [] });
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch everything the page needs from the API
  const loadData = async () => {
    try {
      const [expenseData, summaryData] = await Promise.all([api.getExpenses(), api.getSummary()]);
      setExpenses(expenseData);
      setSummary(summaryData);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  };

  // Runs once when the page first loads
  useEffect(() => {
    const init = async () => {
      try {
        setCategories(await api.getCategories());
      } catch (err) {
        setError(err.message);
      }
      await loadData();
      setLoading(false);
    };
    init();
  }, []);

  // Throws on failure so the form can show the error message
  const handleAdd = async (expense) => {
    await api.createExpense(expense);
    await loadData();
  };

  const handleDelete = async (id) => {
    try {
      await api.deleteExpense(id);
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container">
      <header>
        <h1>SpendWise</h1>
        <p className="muted">Track where your money goes.</p>
      </header>

      {error && <p className="error banner" role="alert">{error}</p>}

      {loading ? (
        <p className="muted">Loading...</p>
      ) : (
        <main className="layout">
          <div className="column">
            <ExpenseForm categories={categories} onAdd={handleAdd} />
            <Summary summary={summary} />
          </div>
          <ExpenseList expenses={expenses} onDelete={handleDelete} />
        </main>
      )}
    </div>
  );
}

export default App;
