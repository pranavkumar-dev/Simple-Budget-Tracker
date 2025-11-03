import { useEffect, useMemo, useState } from 'react'
import Dashboard from './components/Dashboard.jsx'
import TransactionForm from './components/TransactionForm.jsx'
import TransactionList from './components/TransactionList.jsx'
import BillsSection from './components/BillsSection.jsx'
import { loadTransactions, saveTransactions } from './utils/localStorage'

export default function App() {
  const [transactions, setTransactions] = useState(() => loadTransactions())

  useEffect(() => {
    saveTransactions(transactions)
  }, [transactions])

  function handleAdd(txn) {
    setTransactions((prev) => [txn, ...prev])
  }

  function handleDelete(id) {
    setTransactions((prev) => prev.filter((t) => t.id !== id))
  }

  const { totalIncome, totalExpenses, balance } = useMemo(() => {
    const income = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0)
    const expenses = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0)
    return { totalIncome: income, totalExpenses: expenses, balance: income - expenses }
  }, [transactions])

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-600 shadow">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-2xl font-semibold text-white">Simple Budget Tracker</h1>
          <p className="text-white/80 mt-1 text-sm">Track income, expenses and bills effortlessly</p>
        </div>
      </header>
      <main className="flex-1 w-full">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        <Dashboard totalIncome={totalIncome} totalExpenses={totalExpenses} balance={balance} />
        <BillsSection onAdd={handleAdd} />
        <TransactionForm onAdd={handleAdd} />
          <TransactionList transactions={transactions} onDelete={handleDelete} />
        </div>
      </main>
      <footer className="bg-white border-t">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-sm text-gray-500 flex items-center justify-between">
          <span>Local-only • Data saved in your browser</span>
          <span>Built with React + Tailwind</span>
        </div>
      </footer>
    </div>
  )
}
