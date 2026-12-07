import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { api } from "../api.js";
import Message from "../components/Message.jsx";

function Report({ r }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <h3>{r.title}</h3>
      <div className="stats">
        {Object.entries(r.summary).map(([k, v]) => <div className="stat" key={k}>{k}<b>{v}</b></div>)}
      </div>
      <table>
        <thead><tr>{r.columns.map((c) => <th key={c[0]}>{c[1]}</th>)}</tr></thead>
        <tbody>
          {r.rows.map((row, i) => <tr key={i}>{r.columns.map((c) => <td key={c[0]}>{row[c[0]]}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
  );
}

export default function AdminReports() {
  const { adminKey } = useOutletContext();
  const [reports, setReports] = useState([]);
  const [msg, setMsg] = useState(null);
  useEffect(() => {
    setMsg(null);
    Promise.all(["occupancy", "finance"].map((n) => api(`/api/reports/${n}`, { adminKey })))
      .then(setReports).catch((e) => { setReports([]); setMsg({ text: e.message }); });
  }, [adminKey]);
  return (
    <section>
      <h2>Звіти</h2>
      <Message msg={msg} />
      {reports.map((r) => <Report key={r.title} r={r} />)}
    </section>
  );
}
