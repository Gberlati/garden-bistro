"use strict";
const $ = (selector) => document.querySelector(selector);
const all = (selector) => document.querySelectorAll(selector);
const dialog = $("dialog");
const text = (pt, en) => (english ? en : pt);
const money = (n) =>
  n.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
  });
const dishes = [
  [
    "tofu",
    "Tofu ao molho de laranja",
    "Tofu in orange sauce",
    $("#description").textContent,
    "Japanese-style orange tofu with sautéed broccoli and cauliflower, house lentils, white rice, lettuce, tomato, red onion and carrot.",
  ],
  [
    "falafel",
    "Falafel com tahine",
    "Falafel with tahini",
    "Bolinhos de grão-de-bico com molho de tahine, arroz com legumes, beterraba ralada, folhas e tomate.",
    "Chickpea fritters with tahini, vegetable rice, grated beetroot, lettuce and tomato.",
  ],
  [
    "lentilha",
    "Medalhão de lentilha",
    "Lentil medallion",
    "Soja e lentilha grelhadas com chimichurri da casa, arroz com legumes, feijão carioca, farofa e salada com gergelim.",
    "Grilled soy and lentil medallions, house chimichurri, vegetable rice, pinto beans, toasted cassava flour and sesame salad.",
  ],
];
const defaults = JSON.parse($("#defaults").textContent);
let content = defaults,
  english = false,
  index = 0,
  meals = 1,
  drinks = 0;
let state = lunchState(content);
try {
  english = localStorage.getItem("gardenLang") === "en";
} catch {}
const defaultDescription = $('meta[name="description"]').content;
const startTitle = document.title;
const photo = (i) => "assets/images/" + dishes[i][0] + ".webp";
const phone = () => String(content.settings?.whatsappPhone || "").replace(/\D/g, "") || "5548991647142";
const whatsapp = (message) => "https://wa.me/" + phone() + "?text=" + encodeURIComponent(message);
const inactive = () => ["closed", "ended", "soldout"].includes(state.status);

function statusCopy() {
  return {
    open: text("Prato de hoje", "Today's dish"),
    consult: state.current
      ? text("Confirme o atendimento", "Check availability")
      : text("Do nosso cardápio", "From our menu"),
    ended: text("Almoço encerrado", "Lunch service has ended"),
    soldout: text("Prato de hoje esgotado", "Sold out today"),
    closed: text("Fechado hoje", "Closed today"),
  }[state.status];
}

function selectDish(position) {
  index = (position + dishes.length) % dishes.length;
  const [, pt, en, description, translation] = dishes[index];
  const label = text(pt, en);
  $(".hero-img").src = photo(index);
  $(".hero-img").alt = $("#caption").textContent = label;
  all("[data-slide]").forEach((button) => {
    const i = Number(button.dataset.slide);
    button.setAttribute("aria-pressed", String(index === i));
    button.setAttribute("aria-label", text(dishes[i][1], dishes[i][2]));
  });
  const menu = content.dailyMenu;
  $("#dish-title").textContent = state.title || label;
  $("#description").textContent = state.current ? menu.description : text(description, translation);
  const uploaded = state.current && menu.imageUrl;
  $(".photo").hidden = state.current && !uploaded;
  $("#choices").hidden = state.current;
  $("#menu").classList.toggle("no-photo", $(".photo").hidden);
  $("#dish").style.objectPosition = uploaded ? "center" : "";
  $("#dish").src = uploaded || photo(index);
  $("#dish").alt = uploaded ? menu.imageAlt || state.title : label;
}

function showSections() {
  const { offerings = {}, events = [] } = content;
  for (const id of ["frozen", "special"]) {
    $("#" + id).hidden = offerings[id]?.enabled === false;
  }
  $("#congelados").hidden = $('a[href="#congelados"]').hidden = $("#frozen").hidden && $("#special").hidden;
  $("#event-links").replaceChildren();
  for (const item of events.filter((event) => event.enabled)) {
    const link = document.createElement("a");
    const retreat = item.id === "retreats";
    const dinner = item.id === "chef-dinners";
    link.textContent = retreat
      ? text("Planejar retiro", "Plan a retreat")
      : dinner
        ? text("Jantar degustação", "Tasting dinner")
        : item.title;
    link.dataset.contact = "event";
    link.className = "text";
    link.href = whatsapp(
      (item.whatsappMessage || "Olá, Garden! Vim pelo site.") +
        " Tenho interesse em " +
        item.title +
        ". Quais são as datas e valores?",
    );
    $("#event-links").append(link);
  }
  $("#eventos").hidden = $('a[href="#eventos"]').hidden = !$("#event-links").childElementCount;
  const messages = {
    list: "Olá, Garden! Vim pelo site e gostaria de receber o cardápio pela lista de transmissão.",
    special:
      "Olá, Garden! Vim pelo site e quero um orçamento para uma refeição em grupo. Podemos conversar sobre a data e o número de pessoas?",
    frozen:
      offerings.frozen?.whatsappMessage || "Olá, Garden! Gostaria da lista de congelados e dos valores.",
    general: "Olá, Garden! Vim pelo site e gostaria de conversar com a equipe.",
  };
  all("[data-contact]").forEach((link) => {
    if (messages[link.dataset.contact]) link.href = whatsapp(messages[link.dataset.contact]);
    link.target = "_blank";
    link.rel = "noopener";
  });
}

function render() {
  const { settings = {}, dailyMenu: menu = {} } = content;
  state = lunchState(content);
  document.documentElement.lang = text("pt-BR", "en");
  $("#lang span").textContent = text("EN", "PT");
  $("#lang").setAttribute("aria-label", text("English", "Português"));
  all("[data-en]").forEach((node) => {
    node.dataset.pt ??= node.textContent;
    node.textContent = text(node.dataset.pt, node.dataset.en);
  });
  $("#prev").setAttribute("aria-label", text("Prato anterior", "Previous dish"));
  $("#next").setAttribute("aria-label", text("Próximo prato", "Next dish"));
  $(".close").setAttribute("aria-label", text("Fechar", "Close"));
  document.title = text(settings.seoTitle || startTitle, "Garden Bistrô | Vegan lunch in Balneário Piçarras");
  $('meta[name="description"]').content = text(
    settings.seoDescription || defaultDescription,
    "Seasonal vegan lunches, frozen meals and private dining in Balneário Piçarras.",
  );
  all(".price").forEach((el) => (el.textContent = money(state.price)));
  all(".combo").forEach((el) => (el.textContent = money(state.combo)));
  const regular = (settings.regularHours || "Terça a sábado · 12h às 14h30").replace(
    "Terça a sábado · 12h às 14h30",
    text("Terça a sábado · 12h às 14h30", "Tue to Sat · 12 pm – 2:30 pm"),
  );
  const [days, hours] = regular.split(/\s*·\s*/);
  $("#regular").textContent = regular;
  $("#days").textContent = hours ? days : text("Horário", "Hours");
  $("#hours").textContent = hours || days;
  if (state.current && menu.serviceStart && menu.serviceEnd) {
    $("#days").textContent = text("Hoje", "Today");
    $("#hours").textContent = inactive() ? statusCopy() : menu.serviceStart + " – " + menu.serviceEnd;
  }
  if (settings.address) {
    $("#address").textContent = settings.address;
    const parts = settings.address.split(",");
    $("#street").textContent = parts.slice(0, 2).join(",").replace(" - ", " · ");
    $("#city").textContent = parts[2]?.split(" - ")[0].trim() || text("Localização", "Location");
  }
  const standard = defaults.settings;
  $("#map").href =
    settings.address === standard?.address && standard?.mapsUrl
      ? standard.mapsUrl
      : "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent($("#address").textContent);
  $("#instagram").href =
    "https://www.instagram.com/" + encodeURIComponent(settings.instagramHandle || "garden.bistro.sitio");
  $("#tel").href = "tel:+" + phone();
  $("#tel").textContent = "+" + phone().replace(/^(55)(\d{2})(\d{5})(\d{4})$/, "$1 $2 $3-$4");
  $(".lead").textContent =
    text(
      "Um prato diferente a cada dia, com ingredientes da estação em ",
      "A new dish every day, made with seasonal ingredients in ",
    ) +
    $("#city").textContent +
    ".";
  $("#status").textContent = statusCopy();
  $("#notice").hidden = !state.notice;
  $("#notice").textContent = state.notice;
  $("#context").textContent = state.current
    ? text(
        "Avise a equipe sobre alergias antes de pedir.",
        "Tell the team about any allergies before ordering.",
      )
    : text(
        "Exemplo do menu rotativo. Consulte o prato de hoje e a disponibilidade pelo WhatsApp.",
        "Sample from our rotating menu. Ask us on WhatsApp about today's dish and availability.",
      );
  $("#menu .book span").textContent = inactive()
    ? text("Próximo almoço", "Next lunch")
    : state.status === "open"
      ? text("Reservar almoço", "Reserve lunch")
      : text("Consultar almoço", "Ask about lunch");
  if (inactive()) $("header .book span").textContent = text("Próximo almoço", "Next lunch");
  const delivery = $('#mode option[value="delivery"]');
  delivery.disabled = delivery.hidden = state.delivery === "unavailable";
  delivery.textContent =
    state.delivery === "available"
      ? text("Entrega", "Delivery")
      : text("Consultar entrega", "Ask about delivery");
  if (delivery.disabled && $("#mode").value === "delivery") $("#mode").value = "table";
  showSections();
  selectDish(index);
  updateOrder();
}

function updateOrder() {
  const mode = $("#mode").value;
  const intro = state.current
    ? statusCopy() + (inactive() ? "" : " · " + state.title)
    : text(
        "Consulte o prato e o horário de hoje pelo WhatsApp.",
        "Ask us for today's dish and hours on WhatsApp.",
      );
  $("#summary").textContent = intro + (state.notice ? " · " + state.notice : "");
  all(".step").forEach((row, i) => {
    const value = i ? drinks : meals;
    const label = row.querySelector("span").textContent;
    row.querySelector("output").value = value;
    row.querySelectorAll("button").forEach((button) => {
      const up = button.dataset.step === "1";
      button.disabled = up ? value >= (i ? meals : 99) : value <= (i ? 0 : 1);
      button.setAttribute("aria-label", (up ? "+ " : "− ") + label);
    });
  });
  $(".total b").textContent = money(quote(state, meals, drinks));
  $("#send").href = whatsapp(orderMessage(state, mode, meals, drinks));
}

async function refresh() {
  for (const url of ["api/content", "content/garden-content.json"]) {
    try {
      const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(6000) });
      if (!response.ok) continue;
      const data = await response.json();
      if (data.settings && data.dailyMenu) {
        content = data;
        break;
      }
    } catch {
      /* The bundled menu is also usable without the Worker. */
    }
  }
  render();
}

for (const selector of [".dots", "#choices"]) {
  dishes.forEach((dish, i) => {
    const button = document.createElement("button");
    button.dataset.slide = i;
    if (selector === "#choices") {
      const thumb = new Image();
      thumb.loading = "lazy";
      thumb.alt = "";
      thumb.src = photo(i);
      button.append(thumb);
    }
    button.onclick = () => selectDish(i);
    $(selector).append(button);
  });
}
$("#prev").onclick = () => selectDish(index - 1);
$("#next").onclick = () => selectDish(index + 1);
$("#lang").onclick = () => {
  english = !english;
  try {
    localStorage.setItem("gardenLang", text("pt", "en"));
  } catch {}
  render();
};
function nav(open) {
  $("#toggle").setAttribute("aria-expanded", String(open));
  $("#nav").classList.toggle("open", open);
}
document.addEventListener("click", (event) => {
  nav(Boolean(event.target.closest("#toggle")) && !$("#nav").classList.contains("open"));
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && $("#nav").classList.contains("open")) {
    nav(false);
    $("#toggle").focus();
  }
});
all(".book").forEach(
  (button) =>
    (button.onclick = () => {
      render();
      dialog.showModal();
    }),
);
dialog.onclick = (event) => {
  if (event.target === dialog) dialog.close();
};
$("#mode").onchange = updateOrder;
all(".step").forEach((row, i) =>
  row.querySelectorAll("button").forEach((button) => {
    button.onclick = () => {
      if (i) drinks += Number(button.dataset.step);
      else meals += Number(button.dataset.step);
      drinks = Math.min(meals, drinks);
      updateOrder();
    };
  }),
);
$("#dish").onerror = () => {
  if (state.current) {
    $(".photo").hidden = true;
    $("#menu").classList.add("no-photo");
  }
};
render();
if (location.protocol !== "file:") {
  refresh();
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) refresh();
  });
  setInterval(() => {
    if (!document.hidden) refresh();
  }, 120000);
}
