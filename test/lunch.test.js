import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const { lunchState, quote, orderMessage } = runInNewContext(
  readFileSync("site/service.js", "utf8") + "\n({lunchState, quote, orderMessage})",
);
const at = (time, menu = {}, operation = {}) =>
  lunchState(
    {
      dailyMenu: {
        serviceDate: "2026-12-24",
        title: "Tofu",
        publicationStatus: "published",
        price: 41,
        lemonadePrice: 44,
        ...menu,
      },
      operation: { status: "open", noticeText: "interno", noticePublic: false, ...operation },
      settings: { lunchPrice: 40, lemonadePrice: 43 },
    },
    new Date(time),
  );
const noon = "2026-12-24T15:00:00Z";

test("Usa o dia de São Paulo e descarta dados de outro dia", () => {
  const yesterday = at("2026-12-24T02:59:00Z");
  assert.equal(yesterday.current, false);
  assert.equal(yesterday.price, 40);
  assert.equal(yesterday.title, "");
  assert.equal(at("2026-12-24T03:00:00Z").status, "open");
});
test("Encerra às 14h30 e respeita horário especial", () => {
  assert.equal(at("2026-12-24T17:29:59Z").status, "open");
  assert.equal(at("2026-12-24T17:30:00Z").status, "ended");
  assert.equal(at(noon, { serviceEnd: "12:00" }).status, "ended");
});
test("Não divulga rascunho nem aviso privado", () => {
  assert.equal(at(noon, { publicationStatus: "draft" }).title, "");
  assert.equal(at(noon).notice, "");
  assert.equal(at(noon, {}, { noticePublic: true, noticeText: "Feriado" }).notice, "Feriado");
});
test("Não reserva o prato de hoje se estiver fechado ou esgotado", () => {
  for (const status of ["soldout", "closed", "consult"]) {
    const state = status === "soldout" ? at(noon, { publicationStatus: status }) : at(noon, {}, { status });
    assert.equal(state.status, status);
    assert.doesNotMatch(orderMessage(state, "table", 1, 0), /reservar o almoço de hoje/);
  }
});
test("O combo substitui o prato simples, inclusive nos pedidos mistos", () => {
  const state = at(noon);
  assert.equal(quote(state, 3, 2), 129);
  assert.equal(quote(state, 1, 0), 41);
  assert.equal(quote(state, 1, 1), 44);
  const message = orderMessage(state, "pickup", 3, 2);
  assert.match(message, /retirar no bistrô/);
  assert.match(message, /3 almoços, com 2 limonadas/);
  assert.match(message, /Tofu/);
});
test("Desativa entrega conforme o painel", () => {
  assert.equal(at(noon, { deliveryStatus: "unavailable" }).delivery, "unavailable");
});
