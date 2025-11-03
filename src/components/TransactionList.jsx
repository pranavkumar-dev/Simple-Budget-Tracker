export default function TransactionList({ transactions, onDelete }) {
  return (
    <div className="bg-white rounded-lg shadow">
      <div className="flex items-center justify-between px-4 py-3 border-b">
        <h3 className="text-sm font-medium text-gray-700">Transactions</h3>
        <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700">{transactions.length}</span>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full">
        <thead className="bg-gray-100">
          <tr>
            <th className="text-left text-xs font-semibold text-gray-600 uppercase tracking-wider px-4 py-3">Type</th>
            <th className="text-left text-xs font-semibold text-gray-600 uppercase tracking-wider px-4 py-3">Description</th>
            <th className="text-right text-xs font-semibold text-gray-600 uppercase tracking-wider px-4 py-3">Amount</th>
            <th className="text-right text-xs font-semibold text-gray-600 uppercase tracking-wider px-4 py-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {transactions.length === 0 ? (
            <tr>
              <td colSpan={4} className="px-4 py-6 text-center text-gray-500">No transactions yet</td>
            </tr>
          ) : (
            transactions.map((t) => (
              <tr key={t.id} className="border-t">
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${t.type === 'income' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {t.type}
                  </span>
                </td>
                <td className="px-4 py-3">{t.description}</td>
                <td className={`px-4 py-3 text-right ${t.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>₹{t.amount.toFixed(2)}</td>
                <td className="px-4 py-3 text-right">
                  <button onClick={() => onDelete(t.id)} className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 text-gray-800">Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
        </table>
      </div>
    </div>
  )
}

