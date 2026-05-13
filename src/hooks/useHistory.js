import { useState } from 'react';

const HISTORY_KEY = 'h2o.history';
const HISTORY_LIMIT = 10;

export function useHistory() {
  const [history, setHistoryState] = useState(() => {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      const data = raw ? JSON.parse(raw) : [];
      return Array.isArray(data) ? data : [];
    } catch (_) {
      return [];
    }
  });

  const addToHistory = (entry) => {
    setHistoryState((prev) => {
      const filtered = prev.filter(
        (e) =>
          !(
            e.raw === entry.raw &&
            e.unit === entry.unit &&
            e.pRaw === entry.pRaw &&
            e.pUnit === entry.pUnit
          )
      );
      const updated = [entry, ...filtered].slice(0, HISTORY_LIMIT);
      try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
      } catch (_) {}
      return updated;
    });
  };

  const clearHistory = () => {
    setHistoryState([]);
    try {
      localStorage.removeItem(HISTORY_KEY);
    } catch (_) {}
  };

  return {
    history,
    addToHistory,
    clearHistory,
  };
}
