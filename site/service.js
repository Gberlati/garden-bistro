// Use the restaurant's clock, even for visitors in another time zone.
function lunchState(content, now = new Date()) {
  const { dailyMenu: menu = {}, settings = {}, operation = {} } = content;
  const clock = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
  const parts = Object.fromEntries(clock.formatToParts(now).map(({ type, value }) => [type, value]));
  const date = [parts.year, parts.month, parts.day].join("-");
  const time = parts.hour + ":" + parts.minute;
  const current = menu.serviceDate === date && ["published", "soldout"].includes(menu.publicationStatus);
  let status = "consult";
  if (current) {
    if (operation.status === "closed") status = "closed";
    else if (menu.publicationStatus === "soldout") status = "soldout";
    else if (time >= (menu.serviceEnd || "14:30")) status = "ended";
    else if (operation.status === "open") status = "open";
  }
  return {
    status,
    current,
    date,
    title: current ? menu.title : "",
    notice: current && operation.noticePublic ? operation.noticeText : "",
    price: Number((current && menu.price) || settings.lunchPrice || 40),
    combo: Number((current && menu.lemonadePrice) || settings.lemonadePrice || 43),
    delivery: (current && menu.deliveryStatus) || "consult",
  };
}

function quote({ price, combo }, meals, drinks) {
  return (meals - drinks) * price + drinks * combo;
}

function orderMessage(state, mode, meals, drinks) {
  const service = { table: "comer no Garden", pickup: "retirar no bistrô", delivery: "consultar entrega" };
  const request = {
    open: "Gostaria de reservar o almoço de hoje (" + state.title + ").",
    consult: "Qual é o prato do dia e quando vocês atendem?",
    ended: "Vi que o almoço de hoje terminou. Quando será o próximo?",
    soldout: "Vi que o prato esgotou. Posso reservar para outro dia?",
    closed: "Vi que hoje está fechado. Qual é o próximo dia de atendimento?",
  };
  const amounts =
    meals +
    (meals === 1 ? " almoço" : " almoços") +
    (drinks ? ", com " + drinks + (drinks === 1 ? " limonada" : " limonadas") : ", sem limonada");
  return [
    "Olá, Garden! Vim pelo site.",
    request[state.status],
    "Quero " + service[mode] + ".",
    amounts + ". Podem confirmar a disponibilidade e o valor?",
  ].join("\n");
}
