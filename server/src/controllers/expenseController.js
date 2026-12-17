const mongoose = require('mongoose');
const Expense = require('../models/Expense');
const { CATEGORIES } = require('../models/Expense');
const asyncHandler = require('../utils/asyncHandler');

// Small helper: throw an error with an HTTP status attached.
const httpError = (res, status, message) => {
  res.status(status);
  return new Error(message);
};

// GET /api/expenses  -> all expenses, newest first
const getExpenses = asyncHandler(async (req, res) => {
  const expenses = await Expense.find().sort({ date: -1, createdAt: -1 });
  res.json({ success: true, count: expenses.length, data: expenses });
});

// POST /api/expenses  -> create one expense
const createExpense = asyncHandler(async (req, res) => {
  // Only pick the fields we allow, ignore anything else in the body
  const { title, amount, category, date } = req.body;
  const expense = await Expense.create({ title, amount, category, date });
  res.status(201).json({ success: true, data: expense });
});

// DELETE /api/expenses/:id  -> delete one expense
const deleteExpense = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    throw httpError(res, 400, 'Invalid expense id');
  }

  const expense = await Expense.findByIdAndDelete(id);
  if (!expense) {
    throw httpError(res, 404, 'Expense not found');
  }

  res.json({ success: true, data: {} });
});

// GET /api/expenses/summary  -> total spent + total per category
const getSummary = asyncHandler(async (req, res) => {
  const byCategory = await Expense.aggregate([
    { $group: { _id: '$category', total: { $sum: '$amount' }, count: { $sum: 1 } } },
    { $sort: { total: -1 } },
  ]);

  const total = byCategory.reduce((sum, item) => sum + item.total, 0);

  res.json({
    success: true,
    data: {
      total,
      byCategory: byCategory.map((item) => ({
        category: item._id,
        total: item.total,
        count: item.count,
      })),
    },
  });
});

// GET /api/expenses/categories  -> list of allowed categories
const getCategories = (req, res) => {
  res.json({ success: true, data: CATEGORIES });
};

module.exports = {
  getExpenses,
  createExpense,
  deleteExpense,
  getSummary,
  getCategories,
};
