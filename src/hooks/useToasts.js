import { useState } from "react";

export function useToasts() {
  const [toasts, setToasts] = useState([]);
  function pushToast(msg, type = "success", ms = 2500) {
    const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    setToasts((ts) => [...ts, { id, msg, type }]);
    setTimeout(() => setToasts((ts) => ts.filter((t) => t.id !== id)), ms);
  }
  return { toasts, pushToast };
}
