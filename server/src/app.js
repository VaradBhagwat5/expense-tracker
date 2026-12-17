const express = require('express');
const cors = require('cors');
const expenseRoutes = require('./routes/expenseRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

// The Express app is created here (and not started) so tests can import it.
const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'API is running' });
});

app.use('/api/expenses', expenseRoutes);

// Must come last
app.use(notFound);
app.use(errorHandler);

module.exports = app;
