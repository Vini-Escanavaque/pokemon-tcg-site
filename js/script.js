/* =========================================
   1. MENU MOBILE
   Abre/fecha e fecha ao clicar em um link
========================================= */

const button = document.getElementById("menuButton");
const nav = document.getElementById("navigation");

if (button && nav) {
  button.addEventListener("click", () => {
    const open = nav.classList.toggle("navigation-open");
    button.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("navigation-open");
      button.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      nav.classList.remove("navigation-open");
      button.setAttribute("aria-expanded", "false");
    }
  });
}

/* =========================================
   2. ANIMAÇÃO DA POKÉBOLA
   Ativa ao chegar na seção Sobre
========================================= */

const manifesto = document.querySelector(".manifesto");

if (manifesto && "IntersectionObserver" in window) {
  const manifestoObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          manifesto.classList.add("is-visible");
          observer.unobserve(manifesto);
        }
      });
    },
    {
      threshold: 0.3,
    },
  );

  manifestoObserver.observe(manifesto);
}

/* =========================================
   3. EFEITO 3D NA IMAGEM DO ANDRÉ
   Inclinação e brilho seguindo o mouse
========================================= */

const tiltCards = document.querySelectorAll("[data-tilt]");

const canUseMouse = window.matchMedia(
  "(hover: hover) and (pointer: fine)",
).matches;

if (canUseMouse) {
  tiltCards.forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();

      if (!rect.width || !rect.height) return;

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 7;

      const mouseX = (x / rect.width) * 100;
      const mouseY = (y / rect.height) * 100;

      card.style.transform = `
        perspective(900px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        scale3d(1.025, 1.025, 1.025)
      `;

      card.style.setProperty("--mouse-x", `${mouseX}%`);
      card.style.setProperty("--mouse-y", `${mouseY}%`);
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
      card.style.setProperty("--mouse-x", "50%");
      card.style.setProperty("--mouse-y", "50%");
    });
  });
}

/* =========================================
   4. EFEITO HOLOGRÁFICO NOS PRODUTOS
   Inclinação 3D e reflexo individual
========================================= */

const productCards = document.querySelectorAll(".product-card");

if (canUseMouse) {
  productCards.forEach((card) => {
    const image = card.querySelector(".product-image");

    if (!image) return;

    card.addEventListener("mousemove", (event) => {
      const cardRect = card.getBoundingClientRect();
      const imageRect = image.getBoundingClientRect();

      if (!cardRect.width || !cardRect.height) return;
      if (!imageRect.width || !imageRect.height) return;

      // Inclinação 3D do card

      const x = event.clientX - cardRect.left;
      const y = event.clientY - cardRect.top;

      const centerX = cardRect.width / 2;
      const centerY = cardRect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;

      card.style.transform = `
        perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-5px)
      `;

      // Reflexo holográfico da imagem

      const imageX = event.clientX - imageRect.left;
      const imageY = event.clientY - imageRect.top;

      const mouseX = (imageX / imageRect.width) * 100;
      const mouseY = (imageY / imageRect.height) * 100;

      image.style.setProperty("--mouse-x", `${mouseX}%`);
      image.style.setProperty("--mouse-y", `${mouseY}%`);

      card.classList.add("is-tilting");
    });

    card.addEventListener("mouseleave", () => {
      card.classList.remove("is-tilting");
      card.style.transform = "";

      image.style.setProperty("--mouse-x", "50%");
      image.style.setProperty("--mouse-y", "50%");
    });
  });
}

/* =========================================
   5. ANIMAÇÕES AO ROLAR A PÁGINA
   Elementos aparecem suavemente na tela
========================================= */

const revealElements = document.querySelectorAll(`
  .benefits-strip,
  .top-hits-banner,
  .collection .section-title,
  .product-card,
  .collection-note,
  .manifesto,
  .contact-section,
  .footer
`);

revealElements.forEach((element) => {
  element.setAttribute("data-reveal", "");
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
    },
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => {
    element.classList.add("is-revealed");
  });
}

/* =========================================
   6. MODAL INTERATIVO DOS PRODUTOS
   Exibe informações e prepara mensagem no WhatsApp
========================================= */

const productModal = document.getElementById("productModal");
const closeProductModal = document.getElementById("closeProductModal");

const modalProductImage = document.getElementById("modalProductImage");
const modalProductName = document.getElementById("modalProductName");
const modalProductCategory = document.getElementById("modalProductCategory");

const modalProductDescription = document.getElementById(
  "modalProductDescription",
);

const modalWhatsAppButton = document.getElementById("modalWhatsAppButton");

const modalProductCards = document.querySelectorAll(".product-card");

let lastFocusedProduct = null;

function openProductModal(card) {
  if (!productModal) return;

  const image = card.querySelector(".product-image img");
  const name = card.querySelector(".product-details h3");
  const category = card.querySelector(".product-category");
  const description = card.querySelector(".product-details p");

  if (
    !image ||
    !name ||
    !category ||
    !description ||
    !modalProductImage ||
    !modalProductName ||
    !modalProductCategory ||
    !modalProductDescription ||
    !modalWhatsAppButton
  ) {
    return;
  }

  // Guarda o produto que abriu o modal

  lastFocusedProduct = card;

  // Preenche as informações do produto

  modalProductImage.src = image.src;
  modalProductImage.alt = image.alt || name.textContent.trim();

  modalProductName.textContent = name.textContent.trim();
  modalProductCategory.textContent = category.textContent.trim();
  modalProductDescription.textContent = description.textContent.trim();

  // Cria a mensagem automática do WhatsApp

  const productName = name.textContent.trim();

  const message = encodeURIComponent(
    `Olá! Vim pelo site da TopHits e tenho interesse no produto: ${productName}. Gostaria de saber o preço e a disponibilidade!`,
  );

  modalWhatsAppButton.href = `https://wa.me/19971239404?text=${message}`;

  // Abre o modal

  productModal.classList.add("active");
  productModal.setAttribute("aria-hidden", "false");

  document.body.classList.add("modal-open");

  closeProductModal?.focus();
}

/* =========================================
   7. FECHAR MODAL
========================================= */

function hideProductModal() {
  if (!productModal) return;

  productModal.classList.remove("active");
  productModal.setAttribute("aria-hidden", "true");

  document.body.classList.remove("modal-open");

  // Devolve o foco ao produto que abriu o modal

  if (lastFocusedProduct) {
    lastFocusedProduct.focus();
  }
}

/* =========================================
   8. CLIQUE NOS PRODUTOS
========================================= */

modalProductCards.forEach((card) => {
  card.addEventListener("click", (event) => {
    event.preventDefault();
    openProductModal(card);
  });

  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "button");

  card.addEventListener("keydown", (event) => {
    if (event.target !== card) return;

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProductModal(card);
    }
  });
});

/* =========================================
   9. EVENTOS PARA FECHAR O MODAL
========================================= */

// Fecha pelo botão X

closeProductModal?.addEventListener("click", hideProductModal);

// Fecha clicando fora do conteúdo do modal

productModal?.addEventListener("click", (event) => {
  if (event.target.matches("[data-close-modal]")) {
    hideProductModal();
  }
});

// Fecha apertando ESC

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && productModal?.classList.contains("active")) {
    hideProductModal();
  }
});
