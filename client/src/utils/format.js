const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
});

export const formatCurrency = (amount) => currencyFormatter.format(amount);

// Dates are stored at UTC midnight, so format in UTC to avoid showing the wrong day.
export const formatDate = (isoDate) =>
  new Date(isoDate).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });

// Today as YYYY-MM-DD (the format <input type="date"> uses)
export const todayString = () => new Date().toISOString().slice(0, 10);
