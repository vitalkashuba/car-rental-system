import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { api } from "../api.js";

const ClientCtx = createContext(null);
export const useClients = () => useContext(ClientCtx);

export default function ClientLayout() {
  const [clients, setClients] = useState([]);
  const [clientId, setClientId] = useState("");

  const reload = useCallback(async (selectId) => {
    const cs = await api("/api/clients");
    setClients(cs);
    setClientId((cur) => (selectId ? String(selectId) : cur || (cs[0] ? String(cs[0].id) : "")));
  }, []);

  useEffect(() => { reload().catch(() => {}); }, [reload]);

  return (
    <ClientCtx.Provider value={{ clients, clientId, setClientId, reload }}>
      <header>
        <h1>🚗 Прокат автомобілів</h1>
        <Link to="/admin">Адмін-панель →</Link>
      </header>
      <nav>
        <NavLink to="/" end>Каталог</NavLink>
        <NavLink to="/my">Мої угоди</NavLink>
        <NavLink to="/register">Реєстрація клієнта</NavLink>
      </nav>
      <main><Outlet /></main>
    </ClientCtx.Provider>
  );
}
