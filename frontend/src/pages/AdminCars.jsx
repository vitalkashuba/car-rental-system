import { useCallback, useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { api, TYPE_NAMES } from "../api.js";
import Message from "../components/Message.jsx";

export default function AdminCars() {
  const { adminKey } = useOutletContext();
  const [cars, setCars] = useState([]);
  const [msg, setMsg] = useState(null);
  const [f, setF] = useState({ brand: "", model: "", vtype: "economy", year: 2022, base_price: 700 });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const flash = (text, ok) => { setMsg({ text, ok }); setTimeout(() => setMsg(null), 4000); };
  const load = useCallback(() => api("/api/vehicles").then(setCars).catch((e) => flash(e.message)), []);
  useEffect(() => { load(); }, [load]);

  const add = async () => {
    try {
      await api("/api/vehicles", { method: "POST", adminKey, body: { ...f, year: +f.year, base_price: +f.base_price } });
      flash("Авто додано (створено Factory Method)", true); load();
    } catch (e) { flash(e.message); }
  };
  const setStatus = async (id, status) => {
    try { await api(`/api/vehicles/${id}`, { method: "PATCH", adminKey, body: { status } }); flash("Статус оновлено", true); load(); }
    catch (e) { flash(e.message); load(); }
  };
  const del = async (id) => {
    try { await api(`/api/vehicles/${id}`, { method: "DELETE", adminKey }); flash("Видалено", true); load(); }
    catch (e) { flash(e.message); }
  };

  return (
    <section>
      <Message msg={msg} />
      <h2>Додати автомобіль</h2>
      <div className="row">
        <label>Марка<input value={f.brand} onChange={set("brand")} /></label>
        <label>Модель<input value={f.model} onChange={set("model")} /></label>
        <label>Клас
          <select value={f.vtype} onChange={set("vtype")}>
            {Object.entries(TYPE_NAMES).map(([k, n]) => <option key={k} value={k}>{n}</option>)}
          </select>
        </label>
        <label>Рік<input type="number" style={{ width: 90 }} value={f.year} onChange={set("year")} /></label>
        <label>Базова ціна/доба<input type="number" style={{ width: 110 }} value={f.base_price} onChange={set("base_price")} /></label>
        <button className="btn" onClick={add}>Додати</button>
      </div>
      <table>
        <thead><tr><th>#</th><th>Авто</th><th>Клас</th><th>Рік</th><th>Ціна/доба</th><th>Застава</th><th>Статус</th><th></th></tr></thead>
        <tbody>
          {cars.map((v) => (
            <tr key={v.id}>
              <td>{v.id}</td><td>{v.brand} {v.model}</td><td>{v.vtype}</td><td>{v.year}</td>
              <td>{v.price_per_day}</td><td>{v.deposit}</td>
              <td>
                <select value={v.status} onChange={(e) => setStatus(v.id, e.target.value)}>
                  {["available", "rented", "maintenance"].map((s) => <option key={s}>{s}</option>)}
                </select>
              </td>
              <td><button className="btn bad" onClick={() => del(v.id)}>Видалити</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
