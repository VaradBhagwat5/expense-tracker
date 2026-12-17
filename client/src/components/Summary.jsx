import { formatCurrency } from '../utils/format.js';

function Summary({ summary }) {
  const { total, byCategory } = summary;

  return (
    <section className="card">
      <h2>Summary</h2>
      <p className="total">{formatCurrency(total)}</p>
      <p className="muted small">Total spent</p>

      {byCategory.length === 0 ? (
        <p className="muted">Nothing to summarise yet.</p>
      ) : (
        <ul className="bars">
          {byCategory.map((item) => (
            <li key={item.category}>
              <div className="bar-label">
                <span>{item.category}</span>
                <span>{formatCurrency(item.total)}</span>
              </div>
              <div className="bar-track">
                <div className="bar-fill" style={{ width: `${(item.total / total) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default Summary;
