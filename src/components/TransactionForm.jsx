import { useState } from 'react'

export default function TransactionForm({ onAdd }) {
  const [type, setType] = useState('income')
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const normalized = String(amount).replace(',', '.').trim()
    const parsed = parseFloat(normalized)
    if (!description.trim() || Number.isNaN(parsed) || parsed <= 0) return
    const id = (typeof crypto !== 'undefined' && crypto.randomUUID) ? crypto.randomUUID() : Math.random().toString(36).slice(2)
    onAdd({ id, type, description: description.trim(), amount: parsed })
    setDescription('')
    setAmount('')
    setType('income')
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-5 space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
          <select value={type} onChange={(e) => setType(e.target.value)} className="w-full rounded border-gray-300 focus:ring-2 focus:ring-indigo-500">
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="e.g., Salary, Rent" required className="w-full rounded border-gray-300 focus:ring-2 focus:ring-indigo-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
          <input type="number" step="0.01" min="0" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00" required className="w-full rounded border-gray-300 focus:ring-2 focus:ring-indigo-500" />
        </div>
      </div>
      <div className="flex justify-end">
        <button type="submit" className="px-4 py-2 rounded bg-indigo-600 text-white hover:bg-indigo-700">Add Transaction</button>
      </div>
    </form>
  )
}

