// Model validation tests: these do NOT need a database.
const Expense = require('../src/models/Expense');

// Runs validation and returns the error (or null if the data is valid)
const getValidationError = async (data) => {
  try {
    await new Expense(data).validate();
    return null;
  } catch (err) {
    return err;
  }
};

describe('Expense model validation', () => {
  it('accepts a valid expense and applies defaults', async () => {
    const expense = new Expense({ title: 'Lunch', amount: 150 });
    await expect(expense.validate()).resolves.toBeUndefined();
    expect(expense.category).toBe('Other');
    expect(expense.date).toBeInstanceOf(Date);
  });

  it('requires a title', async () => {
    const err = await getValidationError({ amount: 10 });
    expect(err.errors.title.message).toBe('Title is required');
  });

  it('rejects a title that is only spaces', async () => {
    const err = await getValidationError({ title: '   ', amount: 10 });
    expect(err.errors.title).toBeDefined();
  });

  it('rejects a zero or negative amount', async () => {
    const zero = await getValidationError({ title: 'x', amount: 0 });
    const negative = await getValidationError({ title: 'x', amount: -5 });
    expect(zero.errors.amount).toBeDefined();
    expect(negative.errors.amount).toBeDefined();
  });

  it('rejects an unknown category', async () => {
    const err = await getValidationError({ title: 'x', amount: 5, category: 'Gold' });
    expect(err.errors.category).toBeDefined();
  });

  it('rejects a title longer than 100 characters', async () => {
    const err = await getValidationError({ title: 'a'.repeat(101), amount: 5 });
    expect(err.errors.title).toBeDefined();
  });
});
