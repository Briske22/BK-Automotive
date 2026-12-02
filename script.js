// BK Automotive — interações da página
// Para configurar o WhatsApp, informe o número da empresa no formato:
// 55 + DDD + número, somente números. Exemplo fictício: 5527999999999.
const WHATSAPP_NUMBER = "5527996591029";

const searchInput = document.querySelector("#serviceSearch");
const filterButtons = document.querySelectorAll(".filter-btn");
const serviceCards = document.querySelectorAll(".service-card");
const emptyState = document.querySelector("#emptyState");
let activeFilter = "todos";

function filterServices() {
  const searchTerm = searchInput.value.trim().toLocaleLowerCase("pt-BR");
  let visibleCount = 0;

  serviceCards.forEach((card) => {
    const category = card.dataset.category;
    const searchableText = `${card.dataset.name} ${card.textContent}`.toLocaleLowerCase("pt-BR");
    const matchesCategory = activeFilter === "todos" || category === activeFilter;
    const matchesSearch = searchableText.includes(searchTerm);
    const shouldShow = matchesCategory && matchesSearch;

    card.hidden = !shouldShow;
    if (shouldShow) visibleCount++;
  });

  emptyState.hidden = visibleCount !== 0;
}

searchInput.addEventListener("input", filterServices);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });

    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    activeFilter = button.dataset.filter;
    filterServices();
  });
});

// Links dos serviços já preenchem a opção no formulário.
document.querySelectorAll(".quote-link").forEach((link) => {
  link.addEventListener("click", () => {
    const serviceSelect = document.querySelector("#clientService");
    const serviceName = link.dataset.service;
    const matchingOption = [...serviceSelect.options].find((option) => option.text === serviceName);
    if (matchingOption) serviceSelect.value = matchingOption.value;
  });
});

// Menu mobile.
const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Validação do formulário e montagem da mensagem para o WhatsApp.
const contactForm = document.querySelector("#contactForm");
const formFeedback = document.querySelector("#formFeedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.querySelector("#clientName").value.trim();
  const service = document.querySelector("#clientService").value;
  const message = document.querySelector("#clientMessage").value.trim();

  document.querySelector("#nameError").textContent = "";
  document.querySelector("#serviceError").textContent = "";
  formFeedback.textContent = "";

  let isValid = true;

  if (name.length < 2) {
    document.querySelector("#nameError").textContent = "Informe seu nome (mínimo de 2 caracteres).";
    isValid = false;
  }

  if (!service) {
    document.querySelector("#serviceError").textContent = "Selecione um serviço de interesse.";
    isValid = false;
  }

  if (!isValid) {
    formFeedback.textContent = "Revise os campos destacados antes de continuar.";
    return;
  }

  const text = [
    "Olá, BK Automotive! Gostaria de solicitar um orçamento.",
    `Nome: ${name}`,
    `Serviço: ${service}`,
    message ? `Informações sobre o veículo: ${message}` : ""
  ].filter(Boolean).join("\n");

  if (!WHATSAPP_NUMBER) {
    formFeedback.textContent = "O WhatsApp ainda não está configurado.";
    return;
  }

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  formFeedback.textContent = "Mensagem preparada! Confira o WhatsApp para concluir o envio.";
});

document.querySelector("#year").textContent = new Date().getFullYear();
