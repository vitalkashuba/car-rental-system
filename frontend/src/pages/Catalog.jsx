import { useCallback, useEffect, useState } from "react";
import { api, TYPE_NAMES, STATUS_NAMES, today } from "../api.js";
import { useClients } from "../components/ClientLayout.jsx";
import Message from "../components/Message.jsx";

export default function Catalog() {
  const { clients, clientId, setClientId } = useClients();
  const [vtype, setVtype] = useState("");
  const [cars, setCars] = useState([]);
  const [picked, setPicked] = useState(null);
  const [d1, setD1] = useState(today());
  const [d2, setD2] = useState(today(3));
  const [quote, setQuote] = useState(null);
  const [quoteErr, setQuoteErr] = useState("");
  const [msg, setMsg] = useState(null);

  const loadCars = useCallback(() => {
    api("/api/vehicles" + (vtype ? `?vtype=${vtype}` : "")).then(setCars).catch((e) => setMsg({ text: e.message }));
  }, [vtype]);
  useEffect(loadCars, [loadCars]);

  const pick = (v) => { setPicked(v); setD1(today()); setD2(today(3)); setQuote(null); setQuoteErr(""); };

  const doQuote = async () => {
    setQuoteErr("");
    try {
      setQuote(await api("/api/rentals/quote", { method: "POST",
        body: { vehicle_id: picked.id, issue_date: d1, expected_return: d2, client_id: clientId ? +clientId : null } }));
    } catch (e) { setQuote(null); setQuoteErr(e.message); }
  };

  const doRent = async () => {
    try {
      await api("/api/rentals", { method: "POST",
        body: { client_id: +clientId, vehicle_id: picked.id, issue_date: d1, expected_return: d2 } });
      setMsg({ ok: true, text: "Угоду оформлено! Деталі — у розділі «Мої угоди»." });
      setPicked(null); loadCars();
    } catch (e) { setMsg({ text: e.message }); }
  };

  return (
    <section>
      <div className="row">
        <label>Клас
          <select value={vtype} onChange={(e) => setVtype(e.target.value)}>
            <option value="">Усі</option>
            {Object.entries(TYPE_NAMES).map(([k, n]) => <option key={k} value={k}>{n}</option>)}
          </select>
        </label>
        <label>Клієнт
          <select value={clientId} onChange={(e) => setClientId(e.target.value)}>
            {clients.map((c) => <option key={c.id} value={c.id}>{c.full_name}</option>)}
          </select>
        </label>
      </div>
      <Message msg={msg} />
      <div className="grid">
        {cars.map((v) => (
          <div className="card" key={v.id}>
            <h3>{v.brand} {v.model}</h3>
            <div className="mut">{TYPE_NAMES[v.vtype]} · {v.year} р.</div>
            <div className="price">{v.price_per_day.toFixed(0)} грн/доба</div>
            <div className="mut">Застава: {v.deposit.toFixed(0)} грн</div>
            <p><span className={`badge ${v.status}`}>{STATUS_NAMES[v.status]}</span></p>
            <button className="btn" disabled={v.status !== "available"} onClick={() => pick(v)}>Орендувати</button>
          </div>
        ))}
      </div>
      {picked && (
        <div className="card" style={{ marginTop: 18 }}>
          <h2>Оформлення: {picked.brand} {picked.model}</h2>
          <div className="row">
            <label>Дата видачі<input type="date" value={d1} onChange={(e) => { setD1(e.target.value); setQuote(null); }} /></label>
            <label>Дата повернення<input type="date" value={d2} onChange={(e) => { setD2(e.target.value); setQuote(null); }} /></label>
            <button className="btn sec" onClick={doQuote}>Розрахувати</button>
            <button className="btn" disabled={!quote} onClick={doRent}>Оформити прокат</button>
          </div>
          {quote && (
            <div className="box">
              <b>{quote.days} діб — {quote.total.toFixed(2)} грн</b><br />
              {quote.breakdown.map((l, i) => <div key={i}>{l}</div>)}
              Застава (повертається після здачі авто): <b>{quote.deposit.toFixed(0)} грн</b>
            </div>
          )}
          {quoteErr && <div className="msg err">{quoteErr}</div>}
        </div>
      )}
    </section>
  );
}
