let phone = "5548991647142";
let gardenContent = null;
const appBasePath = new URL(
  ".",
  document.currentScript?.src || window.location.href
).pathname.replace(/\/$/, "");

const copy = {
  pt: {
    meta: {
      title: "Garden Bistrô Vegano | Balneário Piçarras",
      description:
        "Bistrô vegano com prato do dia no almoço: R$40, ou R$43 com limonada. Reservas pelo WhatsApp em Balneário Piçarras."
    },
    messages: {
      general: "Olá, Garden! Vim pelo site e gostaria de falar com vocês.",
      menu: "Olá, Garden! Quero reservar o almoço de hoje. Vi no site: almoço R$40 ou almoço com limonada R$43.",
      delivery: "Olá, Garden! Quero consultar se tem entrega para o almoço de hoje.",
      frozen: "Olá, Garden! Quero consultar a lista de congelados veganos disponíveis.",
      event: "Olá, Garden! Quero saber mais sobre eventos com o chef."
    },
    text: {
      "nav.menu": "Menu",
      "nav.orders": "Encomendas",
      "nav.events": "Eventos",
      "nav.location": "Local",
      "hero.eyebrow": "Balneário Piçarras · cozinha vegetal de chef",
      "hero.copy": "Prato do dia no almoço por R$40, promoção com limonada por R$43 e reservas pelo WhatsApp.",
      "hero.primaryCta": "Ver prato do dia",
      "hero.reserveCta": "Reservar almoço",
      "quick.lunch": "Almoço",
      "quick.orders": "Encomendas",
      "quick.events": "Eventos",
      "quick.directions": "Como chegar",
      "menu.eyebrow": "Menu de hoje",
      "menu.title": "Prato do dia para reservar no horário do almoço.",
      "menu.intro": "O Garden comunica o prato do dia pelo Instagram Stories. A web organiza essa informação para virar reserva.",
      "menu.dishTitle": "Prato do dia",
      "menu.dish":
        "Bife de proteína de soja e lentilha germinada grelhado, finalizado com chimichurri caseiro. Arroz salteado com legumes, feijão carioca com especiarias, farofa caseira e saladinha com gergelim tostado.",
      "menu.hours": "12h às 14h30",
      "menu.priceChip": "Almoço R$40",
      "menu.lemonadeChip": "Com limonada R$43",
      "menu.priceLabel": "Almoço",
      "menu.lemonadeLabel": "Almoço + limonada",
      "menu.checkReserve": "Garanta seu almoço fazendo a reserva",
      "menu.checkDelivery": "Comer no local, retirar ou consultar entrega",
      "menu.checkStories": "Avisos de funcionamento saem pelo Instagram Stories",
      "menu.reserveCta": "Reservar almoço",
      "menu.deliveryCta": "Consultar entrega",
      "menu.noticeTitle": "Aviso do dia",
      "menu.noticeCopy": "Quando a cozinha não abre ou muda a operação, o aviso sai hoje pelos stories do Instagram.",
      "menu.sandwichTitle": "Sandubas veganos",
      "menu.sandwichCopy": "Pães, hambúrgueres, recheios e molhos pensados para montar uma experiência saborosa.",
      "menu.lessWasteTitle": "Menos descartáveis",
      "menu.lessWasteCopy": "Uma lógica circular para refeições com menos lixo e mais cuidado no caminho.",
      "experience.eyebrow": "Experiência Garden",
      "experience.title": "Além de bistrô, um espaço de encontro.",
      "experience.copy":
        "A mesa aqui é convite para desacelerar. Entre natureza, sabor e presença, cada refeição vira uma pausa possível dentro do dia.",
      "experience.chefAlt": "Chef do Garden Bistrô em área verde do restaurante",
      "experience.pillarNutrition": "Nutrição",
      "experience.pillarFlavor": "Sabor",
      "experience.pillarCreativity": "Criatividade",
      "experience.pillarNature": "Natureza",
      "orders.eyebrow": "Encomendas e congelados",
      "orders.title": "Comida vegetal para levar o Garden para casa.",
      "orders.intro": "Consulte disponibilidade de congelados, sandubas e encomendas especiais pelo WhatsApp.",
      "orders.frozenTag": "Sob consulta",
      "orders.frozenTitle": "Congelados veganos",
      "orders.frozenCopy": "Opções para ter comida vegetal pronta em casa, conforme disponibilidade da cozinha.",
      "orders.frozenCta": "Consultar lista",
      "orders.sandwichTag": "Eventos e noites",
      "orders.sandwichTitle": "Sandubas veganos",
      "orders.sandwichCopy": "Pães, hambúrgueres e recheios autorais para experiências especiais.",
      "orders.askCta": "Perguntar",
      "orders.specialTag": "Sob encomenda",
      "orders.specialTitle": "Pedidos especiais",
      "orders.specialCopy": "Fale com a cozinha para combinar produções, eventos pequenos ou refeições para grupos.",
      "orders.specialCta": "Conversar",
      "events.eyebrow": "Eventos com o Chef",
      "events.title": "Jantares, retiros e experiências feitas para reunir pessoas.",
      "events.dinnerKicker": "Experiência Garden",
      "events.dinnerTitle": "Jantar degustação em passos",
      "events.dinnerCopy": "Menu vegetal autoral para noites especiais, encontros privados e celebrações.",
      "events.dinnerCta": "Reservar conversa",
      "events.partnerKicker": "Parcerias",
      "events.partnerTitle": "Retiros, práticas e vivências",
      "events.partnerCopy": "Gastronomia como parte de experiências de bem-estar, arte, música e natureza.",
      "events.partnerCta": "Planejar evento",
      "local.eyebrow": "Localização",
      "local.title": "Venha para o Garden.",
      "local.hours": "Terça a sábado · 12h às 14h30",
      "local.mapCta": "Abrir mapa",
      "footer.copy": "Nutrição, sabor e criatividade em comida vegetal."
    }
  },
  en: {
    meta: {
      title: "Garden Vegan Bistro | Balneário Piçarras",
      description:
        "Vegan bistro with a daily lunch plate: R$40, or R$43 with lemonade. Reservations by WhatsApp in Balneário Piçarras."
    },
    messages: {
      general: "Hi Garden! I found you through the website and would like to talk.",
      menu: "Hi Garden! I would like to reserve today's lunch. I saw on the website: lunch R$40 or lunch with lemonade R$43.",
      delivery: "Hi Garden! I would like to check if delivery is available for today's lunch.",
      frozen: "Hi Garden! I would like to ask about the available vegan frozen meals.",
      event: "Hi Garden! I would like to know more about chef events."
    },
    text: {
      "nav.menu": "Menu",
      "nav.orders": "Orders",
      "nav.events": "Events",
      "nav.location": "Location",
      "hero.eyebrow": "Balneário Piçarras · chef-led plant-based food",
      "hero.copy": "Daily lunch plate for R$40, lunch with lemonade for R$43, and reservations by WhatsApp.",
      "hero.primaryCta": "See today's plate",
      "hero.reserveCta": "Reserve lunch",
      "quick.lunch": "Lunch",
      "quick.orders": "Orders",
      "quick.events": "Events",
      "quick.directions": "Directions",
      "menu.eyebrow": "Today's menu",
      "menu.title": "Daily lunch plate, ready to reserve.",
      "menu.intro": "Garden shares the daily plate on Instagram Stories. The website turns that update into an easy reservation.",
      "menu.dishTitle": "Today's plate",
      "menu.dish":
        "Grilled soy protein and sprouted lentil steak finished with homemade chimichurri. Stir-fried rice with vegetables, carioca beans with spices, homemade farofa, and a salad with toasted sesame.",
      "menu.hours": "12 PM to 2:30 PM",
      "menu.priceChip": "Lunch R$40",
      "menu.lemonadeChip": "With lemonade R$43",
      "menu.priceLabel": "Lunch",
      "menu.lemonadeLabel": "Lunch + lemonade",
      "menu.checkReserve": "Reserve to secure your lunch",
      "menu.checkDelivery": "Eat in, take away, or ask about delivery",
      "menu.checkStories": "Opening updates are posted on Instagram Stories",
      "menu.reserveCta": "Reserve lunch",
      "menu.deliveryCta": "Ask about delivery",
      "menu.noticeTitle": "Daily update",
      "menu.noticeCopy": "If the kitchen is closed or the operation changes, the update is posted on Instagram Stories.",
      "menu.sandwichTitle": "Vegan sandwiches",
      "menu.sandwichCopy": "Breads, patties, fillings, and sauces designed for a flavorful experience.",
      "menu.lessWasteTitle": "Less waste",
      "menu.lessWasteCopy": "A circular approach for meals with less waste and more care along the way.",
      "experience.eyebrow": "Garden Experience",
      "experience.title": "More than a bistro, a place to gather.",
      "experience.copy":
        "The table is an invitation to slow down. With nature, flavor, and presence, each meal becomes a pause inside the day.",
      "experience.chefAlt": "Garden Bistro chef in the restaurant garden area",
      "experience.pillarNutrition": "Nutrition",
      "experience.pillarFlavor": "Flavor",
      "experience.pillarCreativity": "Creativity",
      "experience.pillarNature": "Nature",
      "orders.eyebrow": "Orders and frozen meals",
      "orders.title": "Plant-based food to bring Garden home.",
      "orders.intro": "Ask about available frozen meals, sandwiches, and special orders by WhatsApp.",
      "orders.frozenTag": "On request",
      "orders.frozenTitle": "Vegan frozen meals",
      "orders.frozenCopy": "Options to keep plant-based food ready at home, depending on kitchen availability.",
      "orders.frozenCta": "Ask for list",
      "orders.sandwichTag": "Events and nights",
      "orders.sandwichTitle": "Vegan sandwiches",
      "orders.sandwichCopy": "Authorial breads, patties, and fillings for special experiences.",
      "orders.askCta": "Ask",
      "orders.specialTag": "By request",
      "orders.specialTitle": "Special orders",
      "orders.specialCopy": "Talk to the kitchen about small events, custom preparations, or meals for groups.",
      "orders.specialCta": "Talk to us",
      "events.eyebrow": "Events with the Chef",
      "events.title": "Dinners, retreats, and experiences designed to bring people together.",
      "events.dinnerKicker": "Garden Experience",
      "events.dinnerTitle": "Tasting dinner in courses",
      "events.dinnerCopy": "Authorial plant-based menus for special nights, private gatherings, and celebrations.",
      "events.dinnerCta": "Start a conversation",
      "events.partnerKicker": "Partnerships",
      "events.partnerTitle": "Retreats, practices, and gatherings",
      "events.partnerCopy": "Food as part of wellness, art, music, and nature experiences.",
      "events.partnerCta": "Plan an event",
      "local.eyebrow": "Location",
      "local.title": "Come to Garden.",
      "local.hours": "Tuesday to Saturday · 12 PM to 2:30 PM",
      "local.mapCta": "Open map",
      "footer.copy": "Nutrition, flavor, and creativity in plant-based food."
    }
  }
};

let currentLang = localStorage.getItem("gardenLang") || "pt";

function money(value) {
  return `R$${Number(value || 0).toLocaleString("pt-BR", { maximumFractionDigits: 0 })}`;
}

function timeRange(start, end) {
  return `${String(start || "12:00").replace(":", "h")} às ${String(end || "14:30").replace(":", "h")}`;
}

function todayValue() {
  const date = new Date();
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 10);
}

function isCurrentMenu() {
  return gardenContent?.dailyMenu?.serviceDate === todayValue();
}

function effectiveStatus() {
  const menu = gardenContent?.dailyMenu;
  if (!isCurrentMenu() || !["published", "soldout"].includes(menu?.publicationStatus)) {
    return "consult";
  }
  if (menu.publicationStatus === "soldout") return "soldout";
  return gardenContent?.operation?.status || "consult";
}

function whatsappUrl(message) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

function getMenuMessage() {
  const menu = gardenContent?.dailyMenu;
  const settings = gardenContent?.settings;
  const price = money(menu?.price || settings?.lunchPrice || 40);
  const lemonade = money(menu?.lemonadePrice || settings?.lemonadePrice || 43);

  if (!menu) return copy[currentLang].messages.menu;

  if (effectiveStatus() === "closed") {
    return "Olá, Garden! Vi no site que hoje está fechado e quero consultar o próximo atendimento.";
  }

  if (effectiveStatus() === "soldout") {
    return "Olá, Garden! Vi no site que o prato de hoje esgotou e quero consultar o próximo atendimento.";
  }

  if (!isCurrentMenu()) {
    return "Olá, Garden! Quero consultar o prato e o atendimento de hoje.";
  }

  if (effectiveStatus() === "consult") {
    return "Olá, Garden! Quero consultar o atendimento e reservar o prato de hoje.";
  }

  return `Olá, Garden! Quero reservar o almoço de hoje. Vi no site: ${menu.title || "prato do dia"}. Almoço ${price} ou almoço com limonada ${lemonade}.`;
}

function getMessages() {
  const fixed = copy[currentLang].messages;
  const offerings = gardenContent?.offerings || {};
  const event = gardenContent?.events?.find((item) => item.enabled) || {};

  return {
    ...fixed,
    menu: getMenuMessage(),
    frozen: offerings.frozen?.whatsappMessage || fixed.frozen,
    event: event.whatsappMessage || fixed.event
  };
}

function hydrateWhatsAppLinks() {
  document.querySelectorAll("[data-wa]").forEach((link) => {
    const key = link.dataset.wa;
    const messages = getMessages();
    link.href = whatsappUrl(messages[key] || messages.general);
    link.target = "_blank";
    link.rel = "noopener";
  });
}

function getServiceDate() {
  const value = gardenContent?.dailyMenu?.serviceDate;
  return value && isCurrentMenu() ? new Date(`${value}T12:00:00`) : new Date();
}

function hydrateDate() {
  const dateTarget = document.querySelector("[data-current-date]");
  if (!dateTarget) return;

  const locale = currentLang === "en" ? "en-US" : "pt-BR";
  const formatter = new Intl.DateTimeFormat(locale, {
    weekday: "long",
    day: "numeric",
    month: "long"
  });

  dateTarget.textContent = formatter.format(getServiceDate());
}

function statusLabel(status) {
  if (currentLang === "en") {
    if (status === "open") return "Lunch today from 12 PM";
    if (status === "closed") return "Closed today";
    if (status === "soldout") return "Today's plate is sold out";
    return "Check today's service";
  }

  if (status === "open") return "Atendimento hoje a partir das 12h";
  if (status === "closed") return "Fechado hoje";
  if (status === "soldout") return "Prato de hoje esgotado";
  return "Consulte o atendimento de hoje";
}

function hydrateStatus() {
  const status = document.querySelector("[data-today-status]");
  if (!status) return;

  if (gardenContent?.operation?.status) {
    const currentStatus = effectiveStatus();
    status.textContent = statusLabel(currentStatus);
    status.classList.toggle("closed", ["closed", "soldout"].includes(currentStatus));
    status.classList.toggle("open", currentStatus === "open");
    return;
  }

  const day = new Date().getDay();
  const isOpenDay = day >= 2 && day <= 6;
  status.textContent = statusLabel(isOpenDay ? "open" : "consult");
  status.classList.toggle("closed", !isOpenDay);
  status.classList.toggle("open", isOpenDay);
}

function setText(selector, value) {
  document.querySelectorAll(selector).forEach((element) => {
    if (value) element.textContent = value;
  });
}

function setMenuCtas() {
  const status = effectiveStatus();
  const label =
    status === "closed" || status === "soldout" || status === "consult"
      ? currentLang === "en"
        ? "Ask about service"
        : "Consultar atendimento"
      : currentLang === "en"
        ? "Reserve lunch"
        : "Reservar almoço";

  document.querySelectorAll('[data-wa="menu"] span').forEach((element) => {
    element.textContent = label;
  });
}

function applyEditableContent() {
  if (!gardenContent) return;

  const settings = gardenContent.settings || {};
  const operation = gardenContent.operation || {};
  const menu = gardenContent.dailyMenu || {};
  const published =
    isCurrentMenu() && ["published", "soldout"].includes(menu.publicationStatus);
  const price = money(menu.price || settings.lunchPrice || 40);
  const lemonade = money(menu.lemonadePrice || settings.lemonadePrice || 43);
  const hours = timeRange(menu.serviceStart, menu.serviceEnd);
  const title = published ? menu.title : "Consultar prato do dia";
  const description = published
    ? menu.description
    : operation.noticeText || "Consulte o prato do dia pelo Instagram Stories ou WhatsApp.";

  phone = settings.whatsappPhone || phone;

  if (currentLang === "pt") {
    const metaDescription =
      settings.seoDescription || `Bistrô vegano com prato do dia no almoço: ${price}, ou ${lemonade} com limonada.`;
    document.title = settings.seoTitle || document.title;
    const descriptionMeta = document.querySelector('meta[name="description"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (descriptionMeta) descriptionMeta.content = metaDescription;
    if (ogDescription) ogDescription.content = metaDescription;
  }

  setText(
    '[data-i18n="hero.copy"]',
    published
      ? currentLang === "en"
        ? `Daily lunch plate for ${price}, lunch with lemonade for ${lemonade}, and reservations by WhatsApp.`
        : `Prato do dia no almoço por ${price}, promoção com limonada por ${lemonade} e reservas pelo WhatsApp.`
      : currentLang === "en"
        ? "Check today's plate and service directly with Garden on WhatsApp."
        : "Consulte o prato e o atendimento de hoje diretamente com o Garden pelo WhatsApp."
  );
  setText('[data-content="daily-title"]', title);
  setText('[data-content="daily-description"]', description);
  setText('[data-content="menu-hours"]', hours);
  setText('[data-content="price-chip"]', currentLang === "en" ? `Lunch ${price}` : `Almoço ${price}`);
  setText('[data-content="lemonade-chip"]', currentLang === "en" ? `With lemonade ${lemonade}` : `Com limonada ${lemonade}`);
  setText('[data-content="price-value"]', price);
  setText('[data-content="lemonade-value"]', lemonade);

  if (operation.noticePublic !== false && operation.noticeText) {
    setText('[data-content="notice-text"]', operation.noticeText);
  }

  const menuImageContainer = document.querySelector("[data-menu-image-container]");
  const menuImage = document.querySelector("[data-menu-image]");
  if (menuImageContainer && menuImage) {
    if (published && menu.imageUrl) {
      menuImage.src = menu.imageUrl;
      menuImage.alt = menu.imageAlt || menu.title || "Prato do dia";
      menuImageContainer.hidden = false;
    } else {
      menuImageContainer.hidden = true;
      menuImage.removeAttribute("src");
    }
  }

  const mapLink = document.querySelector("[data-map-link]");
  if (mapLink && settings.mapsUrl) mapLink.href = settings.mapsUrl;

  setMenuCtas();
}

async function loadGardenContent() {
  const sources =
    window.location.protocol === "file:"
      ? ["../content/garden-content.json"]
      : [
          `${appBasePath}/api/content`,
          `${appBasePath}/content/garden-content.json`
        ];

  for (const source of sources) {
    try {
      const response = await fetch(source, { cache: "no-store" });
      if (!response.ok) continue;
      gardenContent = await response.json();
      return;
    } catch {
      // Keep static fallback when opened directly from disk or without API.
    }
  }
}

function applyLanguage() {
  const activeCopy = copy[currentLang];
  document.documentElement.lang = currentLang === "en" ? "en" : "pt-BR";
  document.title = activeCopy.meta.title;

  const description = document.querySelector('meta[name="description"]');
  const ogDescription = document.querySelector('meta[property="og:description"]');
  if (description) description.content = activeCopy.meta.description;
  if (ogDescription) ogDescription.content = activeCopy.meta.description;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = activeCopy.text[element.dataset.i18n];
    if (value) element.textContent = value;
  });

  document.querySelectorAll("[data-i18n-attr]").forEach((element) => {
    element.dataset.i18nAttr.split(";").forEach((binding) => {
      const [attribute, key] = binding.split(":").map((part) => part.trim());
      const value = activeCopy.text[key];
      if (attribute && value) element.setAttribute(attribute, value);
    });
  });

  const label = document.querySelector("[data-lang-label]");
  const toggle = document.querySelector("[data-lang-toggle]");
  if (label) label.textContent = currentLang === "en" ? "PT" : "EN";
  if (toggle) {
    toggle.setAttribute(
      "aria-label",
      currentLang === "en" ? "Mudar idioma para português" : "Switch language to English"
    );
  }

  hydrateDate();
  hydrateStatus();
  applyEditableContent();
  hydrateWhatsAppLinks();
}

function hydrateLanguageToggle() {
  const toggle = document.querySelector("[data-lang-toggle]");
  if (!toggle) return;

  toggle.addEventListener("click", () => {
    currentLang = currentLang === "en" ? "pt" : "en";
    localStorage.setItem("gardenLang", currentLang);
    applyLanguage();
    if (window.lucide) window.lucide.createIcons();
  });
}

function hydrateNav() {
  const button = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");
  if (!button || !nav) return;

  button.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    document.body.classList.toggle("nav-open", isOpen);
    button.setAttribute("aria-expanded", String(isOpen));
    button.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
    const icon = button.querySelector("i");
    if (icon) icon.setAttribute("data-lucide", isOpen ? "x" : "menu");
    if (window.lucide) window.lucide.createIcons();
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      document.body.classList.remove("nav-open");
      button.setAttribute("aria-expanded", "false");
      button.setAttribute("aria-label", "Abrir menu");
      const icon = button.querySelector("i");
      if (icon) icon.setAttribute("data-lucide", "menu");
      if (window.lucide) window.lucide.createIcons();
    });
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  hydrateNav();
  hydrateLanguageToggle();
  await loadGardenContent();
  applyLanguage();
  if (window.lucide) window.lucide.createIcons();
});
