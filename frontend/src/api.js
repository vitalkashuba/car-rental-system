// Тонка обгортка над fetch для REST API бекенду.
export async function api(url, { method = "GET", body, adminKey } = {}) {
  const headers = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (adminKey !== undefined) headers["X-Admin-Key"] = adminKey;
  const res = await fetch(url, { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined });
  const data = res.status === 204 ? null : await res.json().catch(() => null);
  if (!res.ok) {
    const d = data && data.detail;
    throw new Error(typeof d === "string" ? d : "Помилка запиту. Перевірте введені дані");
  }
  return data;
}

export const TYPE_NAMES = { economy: "Економ", suv: "Позашляховик", minivan: "Мінівен", premium: "Преміум" };
export const STATUS_NAMES = { available: "Вільний", rented: "У прокаті", maintenance: "На ТО" };
export const today = (offsetDays = 0) => new Date(Date.now() + offsetDays * 864e5).toISOString().slice(0, 10);
