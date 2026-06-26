import { createContext, useContext, useEffect, useState } from "react";
import { fetchNotifications } from "../api/notifications";

const NotificationContext = createContext();

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]);
  const [viewedIds, setViewedIds] = useState(() => {
    const saved = localStorage.getItem("viewedIds");
    return saved ? JSON.parse(saved) : [];
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function loadNotifications(filters = {}) {
    setLoading(true);
    try {
      const data = await fetchNotifications(filters);
      setNotifications(data);
    } catch (err) {
      setError("Failed to fetch notifications");
    } finally {
      setLoading(false);
    }
  }

  function markViewed(id) {
    setViewedIds((prev) => {
      const updated = [...new Set([...prev, id])];
      localStorage.setItem("viewedIds", JSON.stringify(updated));
      return updated;
    });
  }

  useEffect(() => { loadNotifications(); }, []);

  return (
    <NotificationContext.Provider value={{ notifications, viewedIds, markViewed, loadNotifications, loading, error }}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  return useContext(NotificationContext);
}