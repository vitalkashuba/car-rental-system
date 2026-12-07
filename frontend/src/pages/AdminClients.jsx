import { useEffect, useState } from "react";
import { api } from "../api.js";
import Message from "../components/Message.jsx";

export default function AdminClients() {
  const [clients, setClients] = useState([]);
  const [msg, setMsg] = useState(null);
  useEffect(() => { api("/api/clients").then(setClients).catch((e) => setMsg({ text: e.message })); }, []);
  return (
    <section>
      <Message msg={msg} />
      <h2>Клієнти</h2>
      <table>
        <thead><tr><th>#</th><th>ПІБ</th><th>Адреса</th><th>Телефон</th><th>Угод</th></tr></thead>
        <tbody>
          {clients.map((c) => (
            <tr key={c.id}><td>{c.id}</td><td>{c.full_name}</td><td>{c.address}</td><td>{c.phone}</td><td>{c.rentals}</td></tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
