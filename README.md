# Simple Budget Tracker (React + Vite + Tailwind)

A clean, single-page budget tracker to quickly add income and expenses, see totals at a glance, and manage recurring bills. All data is stored locally in your browser via `localStorage` — no accounts or servers required.

## Features
- Add income and expense transactions with description and amount
- Live totals: Total Income, Total Expenses, and Current Balance
- Bills section for quick-add: Light Bill, Phone Bill, Internet Bill, Maintenance
- Delete transactions
- Instant updates and persistence with `localStorage`
- Responsive, modern UI with Tailwind CSS

## Getting Started

Prerequisites: Node.js 18+

Install and run the dev server:

```bash
npm install
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

## Usage
1. Use the Bills section to quickly add common monthly expenses (enter amount, Add Bill).
2. Use the Add Transaction form for any income or expense (choose type, enter description and amount).
3. The dashboard at the top updates immediately. Transactions are stored in your browser and persist across reloads.

## Project Structure

```
src/
  components/
    BillsSection.jsx        # Quick-add predefined bills as expenses
    Dashboard.jsx           # Displays totals and balance
    TransactionForm.jsx     # Add income/expense transactions
    TransactionList.jsx     # Table of transactions with delete
  utils/
    localStorage.js         # Load/save transactions to localStorage
  App.jsx                   # Main layout, state, effects, and wiring
  index.css                 # Tailwind directives and base styles
  main.jsx                  # App bootstrap
```

## Tech Stack
- React (hooks: `useState`, `useEffect`, `useMemo`)
- Vite (fast dev server with HMR)
- Tailwind CSS (utility-first styling)

## Data Persistence
Transactions are saved under a namespaced key in `localStorage`. Data is validated/coerced on load to avoid issues from corrupted entries.

## Notes
- This is a local-only demo app. Clearing browser storage will remove your data.
- Currency is displayed in ₹ for demonstration; adjust as needed.
