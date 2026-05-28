const screens = document.querySelectorAll(".screen");
const navItems = document.querySelectorAll(".nav-item");
const title = document.querySelector("#screenTitle");
const toast = document.querySelector("#toast");
const productSearch = document.querySelector("#productSearch");
const productCards = document.querySelectorAll(".product-card");
const storeButtons = document.querySelectorAll("[data-store-filter]");
const installButton = document.querySelector("#installButton");
let installPrompt = null;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2800);
}

function activateScreen(screenId) {
  screens.forEach((screen) => {
    screen.classList.toggle("active", screen.id === screenId);
  });

  navItems.forEach((item) => {
    item.classList.toggle("active", item.dataset.screen === screenId);
  });

  const current = document.getElementById(screenId);
  title.textContent = current?.dataset.title || "Dashboard principal";
  document.querySelector(".workspace")?.scrollTo({ top: 0, behavior: "smooth" });
}

navItems.forEach((item) => {
  item.addEventListener("click", () => activateScreen(item.dataset.screen));
});

document.querySelector("#loginForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const operator = document.querySelector("#operator").value.trim() || "Operador";
  showToast(`${operator} entrou no painel com permissões de atendimento.`);
});

document.querySelector("#notifyButton").addEventListener("click", () => {
  showToast("9 alertas: estoque mínimo, validade próxima e lembretes de recompra.");
});

storeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    storeButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    const label = button.textContent.trim();
    showToast(`Filtro aplicado: ${label}.`);
  });
});

if (productSearch) {
  productSearch.addEventListener("input", () => {
    const term = productSearch.value.trim().toLowerCase();
    let visibleCount = 0;

    productCards.forEach((card) => {
      const matches = card.dataset.name.toLowerCase().includes(term);
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    if (term && visibleCount === 0) {
      showToast("Nenhum produto encontrado para essa busca.");
    }
  });
}

document.querySelectorAll(".slot.free").forEach((slot) => {
  slot.addEventListener("click", () => {
    slot.textContent = "Rex / banho";
    slot.classList.remove("free");
    slot.classList.add("busy");
    showToast("Horário reservado sem conflito de agenda.");
  });
});

document.querySelector("#scheduleButton").addEventListener("click", () => {
  showToast("Selecione um horário livre na grade para vincular pet e profissional.");
});

document.querySelectorAll(".status-action").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".delivery-card");
    const tag = card.querySelector(".tag");

    if (button.textContent.includes("rota")) {
      tag.textContent = "Em rota";
      tag.className = "tag tag-blue";
      button.textContent = "Marcar entregue";
      showToast("Pedido enviado para a rota do motoboy.");
      return;
    }

    tag.textContent = "Entregue";
    tag.className = "tag tag-green";
    button.textContent = "Ver comprovante";
    showToast("Pedido marcado como entregue.");
  });
});

document.querySelectorAll(".client-pill").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".client-pill").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    showToast(`Cadastro selecionado: ${button.textContent.trim()}.`);
  });
});

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
});

if (installButton) {
  installButton.addEventListener("click", async () => {
    if (!installPrompt) {
      showToast("No celular, use o menu do navegador e escolha Adicionar à tela inicial.");
      return;
    }

    installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    installPrompt = null;
    showToast(choice.outcome === "accepted" ? "PetHub instalado como app." : "Instalação cancelada.");
  });
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {
      showToast("Prévia aberta. O modo offline depende do navegador.");
    });
  });
}
