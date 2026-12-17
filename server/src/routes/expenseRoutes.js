const express = require('express');
const {
  getExpenses,
  createExpense,
  deleteExpense,
  getSummary,
  getCategories,
} = require('../controllers/expenseController');

const router = express.Router();

// NOTE: fixed paths (/summary, /categories) must be declared before "/:id"
router.get('/summary', getSummary);
router.get('/categories', getCategories);

router.route('/').get(getExpenses).post(createExpense);
router.route('/:id').delete(deleteExpense);

module.exports = router;
