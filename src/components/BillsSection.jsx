import { useState } from 'react'

const BILL_TYPES = [
  { key: 'Light Bill', value: 'Light Bill' },
  { key: 'Phone Bill', value: 'Phone Bill' },
  { key: 'Internet Bill', value: 'Internet Bill' },
  { key: 'Maintenance', value: 'Maintenance' },
]

export default function BillsSection({ onAdd }) {
  const [bill, setBill] = useState(BILL_TYPES[0].value)
  const [amount, setAmount] = useState('')

  function handleAdd(e) {
    e.preventDefault()
    const parsed = parseFloat(String(amount).replace(',', '.'))
    if (Number.isNaN(parsed) || parsed <= 0) return
    const id = (typeof crypto !== 'undefined' && crypto.randomUUID) ? crypto.randomUUID() : Math.random().toString(36).slice(2)
    onAdd({ id, type: 'expense', description: bill, amount: parsed })
    setAmount('')
  }

  return (
    <div className="bg-white rounded-lg shadow p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Bills</h2>
      </div>
      <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Bill Type</label>
          <select value={bill} onChange={(e) => setBill(e.target.value)} className="w-full rounded border-gray-300 focus:ring-2 focus:ring-indigo-500">
            {BILL_TYPES.map((b) => (
              <option key={b.key} value={b.value}>{b.value}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
          <input type="number" step="0.01" min="0" required value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00" className="w-full rounded border-gray-300 focus:ring-2 focus:ring-indigo-500" />
        </div>
        <div className="flex items-end">
          <button type="submit" className="w-full sm:w-auto px-4 py-2 rounded bg-indigo-600 text-white hover:bg-indigo-700">Add Bill</button>
        </div>
      </form>
      <p className="mt-3 text-sm text-gray-500">Adds a bill as an expense with the chosen description.</p>
    </div>
  )
}

