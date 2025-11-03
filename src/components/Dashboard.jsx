export default function Dashboard({ totalIncome, totalExpenses, balance }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="bg-white rounded-lg shadow p-5 transition-shadow hover:shadow-md">
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">Total Income</p>
          <span className="text-xl" aria-hidden>💰</span>
        </div>
        <p className="mt-1 text-2xl font-semibold text-green-600">₹{totalIncome.toFixed(2)}</p>
      </div>
      <div className="bg-white rounded-lg shadow p-5 transition-shadow hover:shadow-md">
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">Total Expenses</p>
          <span className="text-xl" aria-hidden>🧾</span>
        </div>
        <p className="mt-1 text-2xl font-semibold text-red-600">₹{totalExpenses.toFixed(2)}</p>
      </div>
      <div className="bg-white rounded-lg shadow p-5 transition-shadow hover:shadow-md">
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">Current Balance</p>
          <span className="text-xl" aria-hidden>📊</span>
        </div>
        <p className={`mt-1 text-2xl font-semibold ${balance >= 0 ? 'text-green-700' : 'text-red-700'}`}>₹{balance.toFixed(2)}</p>
      </div>
    </div>
  );
}

