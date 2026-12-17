// API integration tests. They use an in-memory MongoDB (mongodb-memory-server),
// so your real database is never touched. The first run downloads a MongoDB
// binary, which can take a minute.
const mongoose = require('mongoose');
const request = require('supertest');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../src/app');
const Expense = require('../src/models/Expense');

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  await mongoose.connect(mongoServer.getUri());
}, 120000);

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

// Start every test with an empty collection
beforeEach(async () => {
  await Expense.deleteMany({});
});

describe('POST /api/expenses', () => {
  it('creates an expense and returns 201', async () => {
    const res = await request(app)
      .post('/api/expenses')
      .send({ title: 'Lunch', amount: 250, category: 'Food' });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toMatchObject({ title: 'Lunch', amount: 250, category: 'Food' });
    expect(await Expense.countDocuments()).toBe(1); // really saved in the DB
  });

  it('defaults the category to "Other"', async () => {
    const res = await request(app).post('/api/expenses').send({ title: 'Misc', amount: 5 });
    expect(res.status).toBe(201);
    expect(res.body.data.category).toBe('Other');
  });

  it('returns 400 when the title is missing', async () => {
    const res = await request(app).post('/api/expenses').send({ amount: 10 });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.errors).toContain('Title is required');
    expect(await Expense.countDocuments()).toBe(0);
  });

  it('returns 400 for a negative amount', async () => {
    const res = await request(app).post('/api/expenses').send({ title: 'Bad', amount: -1 });
    expect(res.status).toBe(400);
  });

  it('returns 400 when the amount is not a number', async () => {
    const res = await request(app).post('/api/expenses').send({ title: 'Bad', amount: 'abc' });
    expect(res.status).toBe(400);
  });

  it('returns 400 for an invalid category', async () => {
    const res = await request(app)
      .post('/api/expenses')
      .send({ title: 'Bad', amount: 5, category: 'Gold' });
    expect(res.status).toBe(400);
  });

  it('returns 400 for malformed JSON', async () => {
    const res = await request(app)
      .post('/api/expenses')
      .set('Content-Type', 'application/json')
      .send('{"title": "oops"');
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });
});

describe('GET /api/expenses', () => {
  it('returns an empty list when there are no expenses', async () => {
    const res = await request(app).get('/api/expenses');
    expect(res.status).toBe(200);
    expect(res.body.count).toBe(0);
    expect(res.body.data).toEqual([]);
  });

  it('returns expenses newest first', async () => {
    await Expense.create({ title: 'Old', amount: 1, date: new Date('2026-01-01') });
    await Expense.create({ title: 'New', amount: 2, date: new Date('2026-06-01') });

    const res = await request(app).get('/api/expenses');
    expect(res.body.data.map((e) => e.title)).toEqual(['New', 'Old']);
  });
});

describe('DELETE /api/expenses/:id', () => {
  it('deletes an existing expense', async () => {
    const expense = await Expense.create({ title: 'Delete me', amount: 9 });

    const res = await request(app).delete(`/api/expenses/${expense._id}`);
    expect(res.status).toBe(200);
    expect(await Expense.countDocuments()).toBe(0);
  });

  it('returns 404 when the expense does not exist', async () => {
    const res = await request(app).delete(`/api/expenses/${new mongoose.Types.ObjectId()}`);
    expect(res.status).toBe(404);
  });

  it('returns 400 for an invalid id', async () => {
    const res = await request(app).delete('/api/expenses/not-an-id');
    expect(res.status).toBe(400);
  });
});

describe('GET /api/expenses/summary', () => {
  it('returns zero totals when empty', async () => {
    const res = await request(app).get('/api/expenses/summary');
    expect(res.status).toBe(200);
    expect(res.body.data).toEqual({ total: 0, byCategory: [] });
  });

  it('totals the amounts per category and overall', async () => {
    await Expense.create([
      { title: 'a', amount: 100, category: 'Food' },
      { title: 'b', amount: 50, category: 'Food' },
      { title: 'c', amount: 30, category: 'Transport' },
    ]);

    const res = await request(app).get('/api/expenses/summary');
    expect(res.body.data.total).toBe(180);
    expect(res.body.data.byCategory).toEqual([
      { category: 'Food', total: 150, count: 2 },
      { category: 'Transport', total: 30, count: 1 },
    ]);
  });
});

describe('Other routes', () => {
  it('GET /api/health works', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
  });

  it('returns 404 JSON for unknown routes', async () => {
    const res = await request(app).get('/api/nope');
    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
  });
});
