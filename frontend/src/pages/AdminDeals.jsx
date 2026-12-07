import { useCallback, useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { api, today } from "../api.js";
import Message from "../components/Message.jsx";

const CONDITIONS = { ok: "Без пошкоджень", dirty: "Брудне авто", minor: "Незначні пошк.", major: "Серйозні пошк." };

function ReturnForm({ id, onDone }) {
  const [cond, setCond] = useState("ok");
  const [date, setDate] = useState(today());
  return (
    <>
      <select value={cond} onChange={(e) => setCond(e.target.value)}>
        {Object.entries(CONDITIONS).map(([k, n]) => <option key={k} value={k}>{n}</option>)}
      </select>{" "}
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />{" "}
      <button className="btn" onClick={() => onDone(id, cond, date)}>Прийняти</button>
    </>
  );
}

export default function AdminDeals() {
  const { adminKey } = useOutletContext();
  const [rentals, setRentals] = useState([]);
  const [msg, setMsg] = useState(null);
  const flash = (text, ok) => { setMsg({ text, ok }); setTimeout(() => setMsg(null), 4000); };
  const load = useCallback(() => api("/api/rentals").then(setRentals).catch((e) => flash(e.message)), []);
  useEffect(() => { load(); }, [load]);

  const doReturn = async (id, condition, actual_return) => {
    try {
      const r = await api(`/api/rentals/${id}/return`, { method: "POST", adminKey, body: { condition, actual_return } });
      flash(`Прийнято. Штраф ${r.fine} грн, повернено застави ${r.deposit_returned} грн`, true); load();
    } catch (e) { flash(e.message); }
  };

  return (
    <section>
      <Message msg={msg} />
      <h2>Угоди</h2>
      <table>
        <thead><tr><th>№</th><th>Клієнт</th><th>Авто</th><th>Видача</th><th>Очікується</th><th>Ціна</th><th>Застава</th><th>Штраф</th><th>Дія</th></tr></thead>
        <tbody>
          {rentals.map((r) => (
            <tr key={r.id}>
              <td>{r.id}</td><td>{r.client}</td><td>{r.car}</td><td>{r.issue_date}</td><td>{r.expected_return}</td>
              <td>{r.rent_price}</td><td>{r.deposit}</td>
              <td>{r.fine || 0}{r.fine_reason && <div className="mut">{r.fine_reason}</div>}</td>
              <td>
                {r.status === "active"
                  ? <ReturnForm id={r.id} onDone={doReturn} />
                  : <span className="badge closed">Закрита, повернено {r.deposit_returned} грн застави</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
