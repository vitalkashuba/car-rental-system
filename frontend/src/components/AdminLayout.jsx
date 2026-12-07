import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";

export default function AdminLayout() {
  const [adminKey, setAdminKey] = useState("admin123");
  return (
    <>
      <header>
        <h1>🛠 Адмін-панель прокату</h1>
        <label className="keyl">Ключ: <input type="password" value={adminKey} size="10"
          onChange={(e) => setAdminKey(e.target.value)} /></label>
        <Link to="/">← Клієнтська частина</Link>
      </header>
      <nav>
        <NavLink to="/admin" end>Автопарк</NavLink>
        <NavLink to="/admin/deals">Угоди та повернення</NavLink>
        <NavLink to="/admin/clients">Клієнти</NavLink>
        <NavLink to="/admin/reports">Звіти</NavLink>
      </nav>
      <main><Outlet context={{ adminKey }} /></main>
    </>
  );
}
