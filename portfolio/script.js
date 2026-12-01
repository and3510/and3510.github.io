document.addEventListener("DOMContentLoaded", () => {
  // ---- Cartões da stack também entram com animação ---------------------
  document.querySelectorAll(".topicos .card").forEach((card) => {
    card.classList.add("glass", "reveal");
  });

  // ---- Entrada suave dos elementos ao aparecerem na tela ---------------
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    reveals.forEach((el, i) => {
      el.style.transitionDelay = `${(i % 3) * 70}ms`;
      io.observe(el);
    });
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }

  // ---- Reflexo de luz nas superfícies de vidro seguindo o mouse --------
  document.querySelectorAll(".glass").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--x", `${e.clientX - r.left}px`);
      el.style.setProperty("--y", `${e.clientY - r.top}px`);
    });
  });

  // ---- Botão de copiar e-mail ----------------------------------------
  document.querySelectorAll(".copy-email").forEach((btn) => {
    const label = btn.querySelector("span");
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.email);
        label.textContent = "E-mail copiado!";
        btn.classList.add("copied");
      } catch {
        window.location.href = `mailto:${btn.dataset.email}`;
        return;
      }
      setTimeout(() => {
        label.textContent = "Copiar e-mail";
        btn.classList.remove("copied");
      }, 2000);
    });
  });

  // ---- Link ativo no menu conforme a seção visível ---------------------
  const links = document.querySelectorAll(".nav-list a");
  const sections = [...links].map((a) => document.querySelector(a.getAttribute("href")));
  const markActive = () => {
    const y = window.scrollY + window.innerHeight * 0.35;
    let current = 0;
    sections.forEach((s, i) => { if (s && s.offsetTop <= y) current = i; });
    links.forEach((a, i) => a.classList.toggle("active", i === current));
  };
  window.addEventListener("scroll", markActive, { passive: true });
  markActive();
});
