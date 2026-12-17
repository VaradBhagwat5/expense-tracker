import { formatCurrency, formatDate } from '../utils/format.js';

function ExpenseList({ expenses, onDelete }) {
  return (
    <section className="card">
      <h2>Expenses</h2>

      {expenses.length === 0 ? (
        <p className="muted">No expenses yet. Add your first one!</p>
      ) : (
        <ul className="list">
          {expenses.map((expense) => (
            <li key={expense._id} className="list-item">
              <div>
                <strong>{expense.title}</strong>
                <div className="muted small">
                  <span className="tag">{expense.category}</span> {formatDate(expense.date)}
                </div>
              </div>
              <div className="right">
                <span className="amount">{formatCurrency(expense.amount)}</span>
                <button
                  className="danger"
                  onClick={() => onDelete(expense._id)}
                  aria-label={`Delete ${expense.title}`}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default ExpenseList;
