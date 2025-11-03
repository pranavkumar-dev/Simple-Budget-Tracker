const STORAGE_KEY = 'budget_tracker_transactions_v1';

export function loadTransactions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Coerce and validate entries to avoid runtime errors from corrupted data
    return parsed
      .map((item) => {
        const amountNum = typeof item.amount === 'number' ? item.amount : parseFloat(item.amount);
        if (!item || !item.id || !item.description || !item.type) return null;
        if (Number.isNaN(amountNum) || amountNum < 0) return null;
        const type = item.type === 'expense' ? 'expense' : 'income';
        return { id: String(item.id), description: String(item.description), type, amount: amountNum };
      })
      .filter(Boolean);
  } catch {
    return [];
  }
}

export function saveTransactions(transactions) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  } catch {
    // ignore write errors
  }
}

