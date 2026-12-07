import { useState } from "react";
import { api } from "../api.js";
import { useClients } from "../components/ClientLayout.jsx";
import Message from "../components/Message.jsx";

export default function Register() {
  const { reload } = useClients();
  const [f, setF] = useState({ full_name: "", address: "", phone: "" });
  const [msg, setMsg] = useState(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const c = await api("/api/clients", { method: "POST", body: f });
      setMsg({ ok: true, text: `Клієнта зареєстровано, №${c.id}` });
      setF({ full_name: "", address: "", phone: "" });
      reload(c.id);
    } catch { setMsg({ text: "Перевірте поля форми" }); }
  };

  return (
    <section>
      <h2>Реєстрація клієнта</h2>
      <form className="row" onSubmit={submit}>
        <label>ПІБ<input size="30" value={f.full_name} onChange={set("full_name")} /></label>
        <label>Адреса<input size="30" value={f.address} onChange={set("address")} /></label>
        <label>Телефон<input value={f.phone} onChange={set("phone")} /></label>
        <button className="btn" type="submit">Зареєструвати</button>
      </form>
      <Message msg={msg} />
    </section>
  );
}
