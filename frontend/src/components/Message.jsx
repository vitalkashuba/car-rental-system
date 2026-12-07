export default function Message({ msg }) {
  if (!msg) return null;
  return <div className={`msg ${msg.ok ? "okm" : "err"}`}>{msg.text}</div>;
}
