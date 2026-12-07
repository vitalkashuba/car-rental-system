import { useEffect, useState } from "react";
import { api } from "../api.js";
import { useClients } from "../components/ClientLayout.jsx";

export default function MyRentals() {
  const { clients, clientId, setClientId } = useClients();
  const [rentals, setRentals] = useState([]);
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    if (!clientId) return;
    api(`/api/rentals?client_id=${clientId}`).then(setRentals).catch(() => setRentals([]));
    api(`/api/notifications/${clientId}`).then(setNotes).catch(() => setNotes([]));
  }, [clientId]);

  return (
    <section>
      <div className="row">
        <label>Клієнт
          <select value={clientId} onChange={(e) => setClientId(e.target.value)}>
            {clients.map((c) => <option key={c.id} value={c.id}>{c.full_name}</option>)}
          </select>
        </label>
      </div>
      <h2>Угоди</h2>
      <table>
        <thead><tr><th>№</th><th>Авто</th><th>Видача</th><th>Повернення</th><th>Ціна</th><th>Штраф</th><th>Статус</th></tr></thead>
        <tbody>
          {rentals.map((r) => (
            <tr key={r.id}>
              <td>{r.id}</td><td>{r.car}</td><td>{r.issue_date}</td>
              <td>{r.actual_return || r.expected_return}</td>
              <td>{r.rent_price.toFixed(0)}</td><td>{(r.fine || 0).toFixed(0)}</td>
              <td><span className={`badge ${r.status}`}>{r.status === "active" ? "Активна" : "Закрита"}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2>Сповіщення</h2>
      {notes.length === 0 && <div className="mut">Немає сповіщень</div>}
      {notes.map((n, i) => (
        <div className="box" key={i}><span className="mut">{n.created_at.replace("T", " ")}</span><br />{n.message}</div>
      ))}
    </section>
  );
}
