export function moneyBRL(value: number) {
  return `R$${Number(value || 0).toLocaleString("pt-BR", {
    maximumFractionDigits: 0
  })}`;
}

export function compactTime(value: string) {
  return String(value || "").slice(0, 5).replace(":", "h");
}

export function timeRange(start: string, end: string) {
  return `${compactTime(start || "12:00")} às ${compactTime(end || "14:30")}`;
}

export function whatsappUrl(phone: string, message: string) {
  const cleanPhone = phone.replace(/\D/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function todayISO() {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 10);
}
