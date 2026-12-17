# SpendWise – Expense Tracker (MERN)

A small full-stack web app for tracking personal expenses. Add what you spend, see it in a list, and get a running total broken down by category.

**Problem it solves:** people lose track of where their money goes. SpendWise gives a fast way to log expenses and instantly see totals per category.

> Built with MongoDB, Express.js, React.js and Node.js.

---

## Features

- Add an expense (title, amount, category, date)
- View all expenses, newest first
- Delete an expense
- Live summary: total spent and per-category totals with progress bars
- Validation on both the client (instant feedback) and the server (never trusting the client)
- Consistent JSON error responses and friendly error messages in the UI
- Automated tests for the model and the API

<!-- TODO: after you finish Tasks 2 and 3 from YOUR_TASKS.md, add these lines:
- Edit an existing expense
- Filter expenses by category and month
-->

## User workflow

1. Open the app. Existing expenses and the summary load automatically.
2. Fill in the form and press **Add expense**. The list and summary update.
3. Press **Delete** on any row to remove it. The summary updates again.

## Technologies

| Layer    | Tech                                              |
| -------- | ------------------------------------------------- |
| Database | MongoDB with Mongoose (schema + validation)       |
| Backend  | Node.js, Express 5, cors, dotenv                  |
| Frontend | React 19, Vite (plain `fetch`, no extra libraries)|
| Testing  | Jest, Supertest, mongodb-memory-server            |

## Architecture

```
┌────────────────┐   fetch /api/*   ┌──────────────────────┐   Mongoose   ┌──────────┐
│  React (Vite)  │ ───────────────► │  Express API (Node)  │ ───────────► │ MongoDB  │
│  localhost:5173│ ◄─────────────── │  localhost:5000      │ ◄─────────── │          │
└────────────────┘      JSON        └──────────────────────┘              └──────────┘
```

In development, Vite proxies any request starting with `/api` to the Express server, so the frontend needs no CORS setup.

```
expense-tracker/
├── server/
│   ├── src/
│   │   ├── config/db.js              # MongoDB connection
│   │   ├── models/Expense.js         # Schema + validation rules
│   │   ├── controllers/              # Request logic (one function per endpoint)
│   │   ├── routes/expenseRoutes.js   # URL -> controller mapping
│   │   ├── middleware/errorHandler.js# 404 + central error handling
│   │   ├── utils/asyncHandler.js     # Forwards async errors to the error handler
│   │   ├── app.js                    # Express app (exported for tests)
│   │   └── server.js                 # Connects to DB and starts listening
│   └── tests/                        # Jest tests
└── client/
    └── src/
        ├── api/expenseApi.js         # All backend calls live here
        ├── components/               # ExpenseForm, ExpenseList, Summary
        ├── utils/format.js           # Currency and date formatting
        └── App.jsx                   # Page state and data loading
```

Request flow (adding an expense): `ExpenseForm` → `App.handleAdd` → `expenseApi.createExpense` → `POST /api/expenses` → `expenseController.createExpense` → `Expense.create` (Mongoose validates) → MongoDB → JSON response → `App` reloads the list and summary.

## API reference

| Method | Endpoint                   | Description                         | Success | Errors   |
| ------ | -------------------------- | ----------------------------------- | ------- | -------- |
| GET    | `/api/health`              | Health check                        | 200     | –        |
| GET    | `/api/expenses`            | List all expenses (newest first)    | 200     | –        |
| POST   | `/api/expenses`            | Create an expense                   | 201     | 400      |
| DELETE | `/api/expenses/:id`        | Delete an expense                   | 200     | 400, 404 |
| GET    | `/api/expenses/summary`    | Total + per-category totals         | 200     | –        |
| GET    | `/api/expenses/categories` | Allowed categories                  | 200     | –        |

Success responses look like `{ "success": true, "data": ... }`.
Errors look like `{ "success": false, "message": "Validation failed", "errors": ["Title is required"] }`.

Validation rules: `title` required (max 100 chars), `amount` required and greater than 0, `category` must be one of the allowed list, `date` defaults to today.

## Setup and installation

**Prerequisites:** Node.js 18 or newer, and MongoDB (either installed locally, or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster).

```bash
git clone <your-repo-url>
cd expense-tracker

# Backend
cd server
npm install
cp .env.example .env        # on Windows: copy .env.example .env
# Edit .env if your MongoDB is not at mongodb://127.0.0.1:27017

# Frontend (in a second terminal)
cd client
npm install
```

## Running the application

Open two terminals:

```bash
# Terminal 1 – API on http://localhost:5000
cd server
npm run dev

# Terminal 2 – React app on http://localhost:5173
cd client
npm run dev
```

Then open http://localhost:5173.

## Testing

```bash
cd server
npm test              # all tests
npm run test:model    # model validation only (no database needed)
```

- `tests/expense.model.test.js` checks the schema rules (required fields, amount limits, category list).
- `tests/expense.api.test.js` calls the real API with Supertest against an in-memory MongoDB, so your real data is never touched. The first run downloads a MongoDB binary, so it needs internet and may take a minute.

<!-- TODO: run these by hand, then keep only what you really did:
Manual checks done: adding, listing and deleting expenses in the browser; submitting an empty form; entering a negative amount; stopping the backend to confirm the UI shows "Cannot reach the server".
-->
Manual checks done: TODO

## Screenshots

<!-- TODO: take screenshots, save them in docs/ and keep these lines -->
![Home screen](docs/screenshot-home.png)
![Validation error](docs/screenshot-error.png)

Demo video (optional): <!-- TODO: paste link -->

## Known limitations

- No user accounts or login: everyone using the app sees the same data.
- No pagination: the list loads every expense at once.
- Currency is fixed to INR (₹).
- No automated tests for the React components (only backend tests).
- The API tests need internet on first run to download the in-memory MongoDB binary.

---

## AI development experience – how I used Code0

<!-- TODO: FILL THIS IN YOURSELF after doing the tasks in YOUR_TASKS.md. Only describe what you really did. -->

I used the Code0 (CodeZero) VS Code extension as a coding assistant while building and extending this project. I treated its output as a draft: I read every change, ran it, and tested it before keeping it.

### Task 1 – Understanding the codebase
- **How Code0 helped:** TODO
- **What I verified myself:** TODO
- **Outcome:** TODO

### Task 2 – Edit expense feature (API + UI)
- **How Code0 helped:** TODO
- **What I verified myself:** TODO
- **Outcome:** TODO

### Task 3 – Filter by category and month
- **How Code0 helped:** TODO
- **What I verified myself:** TODO
- **Outcome:** TODO

### Task 4 – Tests and debugging
- **How Code0 helped:** TODO
- **What I verified myself:** TODO
- **Outcome:** TODO

### Reflection
TODO: one short paragraph. What did Code0 get right, what did you have to correct?
