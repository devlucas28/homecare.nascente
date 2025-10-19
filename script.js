document.addEventListener("DOMContentLoaded", () => {
  /* ================================================= */
  /* 1. FUNCIONALIDADE DO MENU HAMBÚRGUER (MOBILE) */
  /* ================================================= */
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");

  if (menuToggle && navMenu) {
    // A. Abre e fecha o menu ao clicar no botão
    menuToggle.addEventListener("click", function () {
      navMenu.classList.toggle("is-open");
    });

    // B. Fecha o menu ao clicar em qualquer link (incluindo links que mudam de página)
    const navLinks = navMenu.querySelectorAll("a");
    navLinks.forEach((link) => {
      link.addEventListener("click", function () {
        navMenu.classList.remove("is-open");
      });
    });
  }

  /* ================================================= */
  /* 2. CÓDIGO PARA A ANIMAÇÃO DO ORGANOGRAMA (SE USADO) */
  /* ================================================= */
  const organogramaSection = document.getElementById("organograma");
  const organogramaImageContainer = document.getElementById(
    "organogramaImageContainer"
  );

  if (organogramaSection && organogramaImageContainer) {
    organogramaSection.addEventListener("mouseenter", () => {
      if (!organogramaImageContainer.classList.contains("show")) {
        organogramaImageContainer.classList.add("show");
      }
    });
  }

  /* ================================================= */
  /* 3. SCROLL REVEAL (ANIMAÇÃO AO SCROLLAR) */
  /* ================================================= */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
        // A remoção da classe ('else') é opcional, deixei comentado
      });
    },
    {
      threshold: 0.1,
    }
  );

  document.querySelectorAll(".scroll-reveal").forEach((element) => {
    observer.observe(element);
  });
});

/* ================================================= */
/* 4. SCROLL SUAVE PARA LINKS DE NAVEGAÇÃO (FORA DO DOMContentLoaded) */
/* ================================================= */
// Este bloco pode e deve ficar FORA do DOMContentLoaded
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    // Verifica se o hash não está vazio e se é diferente do hash atual (para evitar loop)
    if (
      this.getAttribute("href") !== "#" &&
      this.getAttribute("href") !== window.location.hash
    ) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        // Calcula a posição para rolar, subtraindo a altura do cabeçalho fixo
        const headerHeight = document.querySelector(".header").offsetHeight;
        const targetPosition = targetElement.offsetTop - headerHeight - 10; // -10 para um pequeno padding

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    }
  });
});

/* ================================================= */
/* 5. FUNCIONALIDADE ADICIONAL (Exemplo: Alerta de Contato) */
/* ================================================= */
// Este bloco pode ficar FORA do DOMContentLoaded
const contatoAnchor = document.querySelector('a[href="#contato"]');
if (contatoAnchor) {
  contatoAnchor.addEventListener("click", () => {
    // O scroll já acontece acima, este é só um feedback extra
  });
}
