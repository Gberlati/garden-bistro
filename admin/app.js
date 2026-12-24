const statusLabels = {
  open: "Aberto hoje",
  closed: "Fechado hoje",
  consult: "Consultar atendimento"
};

const appBasePath = new URL(
  "../",
  document.currentScript?.src || window.location.href
).pathname.replace(/\/$/, "");

const state = {
  content: null,
  status: "consult",
  selectedPhoto: null,
  removePhoto: false
};

const adminShell = document.querySelector("[data-admin-shell]");
const contentForm = document.querySelector("[data-content-form]");
const toast = document.querySelector("[data-toast]");

function todayValue() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Sao_Paulo" }).format(new Date());
}

function money(value) {
  return `R$${Number(value || 0).toLocaleString("pt-BR", { maximumFractionDigits: 0 })}`;
}

function timeLabel(start, end) {
  return `${String(start || "12:00").replace(":", "h")} às ${String(end || "14:30").replace(":", "h")}`;
}

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}


async function api(path, options = {}) {
  const isJsonBody = typeof options.body === "string";
  const response = await fetch(`${appBasePath}${path}`, {
    headers: {
      ...(isJsonBody ? { "Content-Type": "application/json" } : {}),
      ...(options.headers || {})
    },
    ...options
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Erro de conexão");
  return data;
}

async function initSession() {
  await api("/admin/api/session");
  adminShell.hidden = false;
  await loadContent();
}

async function loadContent() {
  state.content = await api("/admin/api/content");
  state.status = state.content.operation?.status || "consult";
  state.selectedPhoto = null;
  state.removePhoto = false;
  fillForm();
  renderPreview();
}

function formValue(name) {
  return contentForm.elements[name]?.value || "";
}

function setFormValue(name, value) {
  const field = contentForm.elements[name];
  if (!field) return;
  if (field.type === "checkbox") {
    field.checked = Boolean(value);
    return;
  }
  field.value = value ?? "";
}

function fillForm() {
  const content = state.content;
  const menu = content.dailyMenu || {};
  const settings = content.settings || {};
  const operation = content.operation || {};

  setFormValue("serviceDate", menu.serviceDate || todayValue());
  setFormValue("publicationStatus", menu.publicationStatus || "published");
  setFormValue("title", menu.title || "Prato do dia");
  setFormValue("description", menu.description || "");
  setFormValue("price", menu.price || settings.lunchPrice || 40);
  setFormValue("lemonadePrice", menu.lemonadePrice || settings.lemonadePrice || 43);
  setFormValue("serviceStart", menu.serviceStart || "12:00");
  setFormValue("serviceEnd", menu.serviceEnd || "14:30");
  setFormValue("deliveryStatus", menu.deliveryStatus || "consult");
  setFormValue("noticePublic", operation.noticePublic !== false);
  setFormValue("noticeType", operation.noticeType || "normal");
  setFormValue("noticeText", operation.noticeText || "");
  setFormValue("whatsappPhone", settings.whatsappPhone || "");
  setFormValue("instagramHandle", settings.instagramHandle || "");
  setFormValue("address", settings.address || "");
  setFormValue("regularHours", settings.regularHours || "");

  const updated = content.updatedAt ? new Date(content.updatedAt) : null;
  document.querySelector("[data-last-updated]").textContent = updated
    ? `Última atualização: ${updated.toLocaleString("pt-BR")}`
    : "Conteúdo pronto para editar";

  updateStatusButtons();
  updatePhotoPreview(normalizeImageUrl(menu.imageUrl));
}

function normalizeImageUrl(value) {
  const source = String(value || "").trim();
  if (!source) return "";
  if (
    source.startsWith("/") ||
    source.startsWith("http://") ||
    source.startsWith("https://")
  ) {
    return source;
  }
  return `${appBasePath}/${source.replace(/^\/+/, "")}`;
}

function updateStatusButtons() {
  document.querySelectorAll("[data-status-button]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.statusButton === state.status);
  });
}

function updatePhotoPreview(src) {
  const figure = document.querySelector("[data-photo-preview]");
  const image = document.querySelector("[data-photo-preview-image]");
  const previewImage = document.querySelector("[data-preview-image]");

  if (!src) {
    figure.hidden = true;
    image.removeAttribute("src");
    previewImage.hidden = true;
    previewImage.removeAttribute("src");
    return;
  }

  figure.hidden = false;
  image.src = src;
  previewImage.hidden = false;
  previewImage.src = src;
}

function collectContent(publicationStatus) {
  const content = structuredClone(state.content);
  content.settings = {
    ...content.settings,
    whatsappPhone: formValue("whatsappPhone"),
    instagramHandle: formValue("instagramHandle").replace(/^@/, ""),
    address: formValue("address"),
    regularHours: formValue("regularHours"),
    lunchPrice: Number(formValue("price") || 40),
    lemonadePrice: Number(formValue("lemonadePrice") || 43)
  };

  content.operation = {
    ...content.operation,
    status: state.status,
    noticeType: formValue("noticeType"),
    noticeText: formValue("noticeText"),
    noticePublic: Boolean(contentForm.elements.noticePublic.checked)
  };

  const existingImage = state.removePhoto ? "" : content.dailyMenu?.imageUrl || "";
  content.dailyMenu = {
    ...content.dailyMenu,
    serviceDate: formValue("serviceDate"),
    title: formValue("title"),
    description: formValue("description"),
    imageUrl: existingImage,
    imageAlt: formValue("title") ? `${formValue("title")} do Garden Bistrô` : "",
    price: Number(formValue("price") || 40),
    lemonadePrice: Number(formValue("lemonadePrice") || 43),
    serviceStart: formValue("serviceStart"),
    serviceEnd: formValue("serviceEnd"),
    deliveryStatus: formValue("deliveryStatus"),
    publicationStatus
  };

  return content;
}

function buildWhatsappMessage(content = collectContent(formValue("publicationStatus"))) {
  const menu = content.dailyMenu || {};
  const price = money(menu.price || content.settings?.lunchPrice || 40);
  const lemonade = money(menu.lemonadePrice || content.settings?.lemonadePrice || 43);
  const link = new URL("../", location.href).href;
  if (menu.publicationStatus === "draft" || menu.serviceDate !== todayValue()) return "Consulte o próximo almoço do Garden Bistrô em " + link;
  if (content.operation.status === "closed") return "Hoje o Garden está fechado. Próximo atendimento em " + link;
  if (menu.publicationStatus === "soldout") return "O prato de hoje esgotou. Acompanhe o próximo almoço em " + link;
  return ["Garden Bistrô · " + menu.serviceDate.split("-").reverse().join("/"), menu.title, menu.description, timeLabel(menu.serviceStart, menu.serviceEnd),
    price + " ou " + lemonade + " com limonada.", "Consulte a disponibilidade em " + link].join("\n");
}

function renderPreview() {
  const content = collectContent(formValue("publicationStatus") || "published");
  const menu = content.dailyMenu || {};

  document.querySelector("[data-summary-title]").textContent = menu.title || "Prato do dia";
  document.querySelector("[data-summary-price]").textContent = `${money(menu.price)} · ${money(menu.lemonadePrice)} com limonada`;
  document.querySelector("[data-summary-hours]").textContent = timeLabel(menu.serviceStart, menu.serviceEnd);
  document.querySelector("[data-preview-title]").textContent = menu.title || "Prato do dia";
  document.querySelector("[data-preview-status]").textContent =
    menu.publicationStatus === "draft" ? "Rascunho" :
    menu.serviceDate !== todayValue() ? "Fora da data de hoje" :
    menu.publicationStatus === "soldout" ? "Esgotado" : statusLabels[state.status];
  document.querySelector("[data-preview-description]").textContent = menu.description || "";
  document.querySelector("[data-preview-price]").textContent = money(menu.price);
  document.querySelector("[data-preview-lemonade]").textContent = `${money(menu.lemonadePrice)} com limonada`;
  document.querySelector("[data-whatsapp-preview]").textContent = buildWhatsappMessage(content);
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function loadImage(dataUrl) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = dataUrl;
  });
}

async function prepareImage(file) {
  const dataUrl = await fileToDataUrl(file);
  const image = await loadImage(dataUrl);
  const maxSize = 1800;
  const scale = Math.min(1, maxSize / Math.max(image.width, image.height));
  const width = Math.round(image.width * scale);
  const height = Math.round(image.height * scale);

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  context.drawImage(image, 0, 0, width, height);
  const blob = await new Promise((resolve, reject) => {
    canvas.toBlob(
      (result) => (result ? resolve(result) : reject(new Error("Não foi possível preparar a foto."))),
      "image/jpeg",
      0.86
    );
  });

  return {
    filename: file.name.replace(/\.[^.]+$/, ".jpg"),
    blob,
    previewUrl: URL.createObjectURL(blob)
  };
}

async function uploadSelectedPhoto() {
  if (!state.selectedPhoto) return null;

  return api("/admin/api/upload-image", {
    method: "POST",
    headers: {
      "Content-Type": state.selectedPhoto.blob.type,
      "X-Filename": state.selectedPhoto.filename
    },
    body: state.selectedPhoto.blob
  });
}

async function saveContent(publicationStatus) {
  const submitButtons = contentForm.querySelectorAll("button");
  submitButtons.forEach((button) => {
    button.disabled = true;
  });

  try {
    const nextContent = collectContent(publicationStatus);
    const upload = await uploadSelectedPhoto();
    if (upload) {
      nextContent.dailyMenu.imageUrl = upload.imageUrl;
      state.removePhoto = false;
    }

    state.content = await api("/admin/api/content", {
      method: "PUT",
      body: JSON.stringify(nextContent)
    });

    if (state.selectedPhoto?.previewUrl) URL.revokeObjectURL(state.selectedPhoto.previewUrl);
    state.selectedPhoto = null;
    fillForm();
    renderPreview();
    showToast({ draft: "Rascunho salvo", soldout: "Prato esgotado", published: "Publicado" }[publicationStatus]);
  } catch (error) {
    showToast(error.message);
  } finally {
    submitButtons.forEach((button) => {
      button.disabled = false;
    });
  }
}

document.querySelector("[data-logout]").addEventListener("click", async () => {
  window.location.assign("/cdn-cgi/access/logout");
});

document.querySelectorAll("[data-status-button]").forEach((button) => {
  button.addEventListener("click", () => {
    state.status = button.dataset.statusButton;
    updateStatusButtons();
    renderPreview();
  });
});

contentForm.addEventListener("input", renderPreview);
contentForm.addEventListener("change", renderPreview);

contentForm.addEventListener("submit", (event) => {
  event.preventDefault();
  saveContent(formValue("publicationStatus"));
});


document.querySelector("[data-duplicate-today]").addEventListener("click", () => {
  setFormValue("serviceDate", todayValue());
  setFormValue("publicationStatus", "published");
  renderPreview();
  showToast("Data ajustada para hoje");
});

document.querySelector("[data-photo-input]").addEventListener("change", async (event) => {
  const file = event.target.files?.[0];
  if (!file) return;

  showToast("Preparando foto...");
  if (state.selectedPhoto?.previewUrl) URL.revokeObjectURL(state.selectedPhoto.previewUrl);
  state.selectedPhoto = await prepareImage(file);
  state.removePhoto = false;
  updatePhotoPreview(state.selectedPhoto.previewUrl);
  renderPreview();
});

document.querySelector("[data-remove-photo]").addEventListener("click", () => {
  if (state.selectedPhoto?.previewUrl) URL.revokeObjectURL(state.selectedPhoto.previewUrl);
  state.selectedPhoto = null;
  state.removePhoto = true;
  contentForm.elements.photo.value = "";
  updatePhotoPreview("");
  renderPreview();
});

document.querySelector("[data-copy-whatsapp]").addEventListener("click", async () => {
  const message = document.querySelector("[data-whatsapp-preview]").textContent;
  await navigator.clipboard.writeText(message);
  showToast("Mensagem copiada");
});

document.addEventListener("DOMContentLoaded", () => {

  initSession().catch((error) => {
    showToast(error.message);
  });
});
