// Fleurs de Bonheur — petites interactions
document.addEventListener("DOMContentLoaded", () => {
  // Année du pied de page
  document.getElementById("year").textContent = new Date().getFullYear();

  // ---- Menu mobile ----
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    header.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", open);
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("is-open");
    header.classList.remove("menu-open");
    toggle.setAttribute("aria-expanded", "false");
  }));

  // ---- Filtres de la galerie ----
  const filters = document.querySelectorAll(".filter");
  const items = [...document.querySelectorAll(".g-item")];
  const applyFilter = (cat) => {
    filters.forEach(f => f.classList.toggle("is-active", f.dataset.filter === cat));
    items.forEach(it => {
      const show = cat === "all" || it.dataset.cat.split(" ").includes(cat);
      it.classList.toggle("is-hidden", !show);
    });
  };
  filters.forEach(f => f.addEventListener("click", () => applyFilter(f.dataset.filter)));

  // Les cartes de catégories filtrent la galerie
  document.querySelectorAll(".cat-card[data-goto]").forEach(card =>
    card.addEventListener("click", () => applyFilter(card.dataset.goto))
  );

  // ---- Visionneuse ----
  const lb = document.getElementById("lightbox");
  const lbImg = lb.querySelector("img");
  const lbCap = lb.querySelector("figcaption");
  let current = 0;
  const visible = () => items.filter(it => !it.classList.contains("is-hidden"));

  const show = (idx) => {
    const list = visible();
    current = (idx + list.length) % list.length;
    const it = list[current];
    const img = it.querySelector("img");
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCap.textContent = it.querySelector("figcaption").textContent;
  };
  const open = (it) => {
    show(visible().indexOf(it));
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };
  const close = () => {
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  items.forEach(it => it.addEventListener("click", () => open(it)));
  lb.querySelector(".lb-close").addEventListener("click", close);
  lb.querySelector(".lb-prev").addEventListener("click", e => { e.stopPropagation(); show(current - 1); });
  lb.querySelector(".lb-next").addEventListener("click", e => { e.stopPropagation(); show(current + 1); });
  lb.addEventListener("click", e => { if (e.target === lb) close(); });
  document.addEventListener("keydown", e => {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });

  // ---- Formulaire de contact (ouvre la messagerie) ----
  const form = document.getElementById("contact-form");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const d = new FormData(form);
    const subject = `Demande de création — ${d.get("type")}`;
    const body = `Bonjour,\n\n${d.get("message") || ""}\n\n${d.get("prenom")}\n${d.get("email")}`;
    const to = form.closest(".contact").querySelector('a[href^="mailto:"]').getAttribute("href").replace("mailto:", "");
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  // ---- Apparition douce au défilement ----
  const toReveal = document.querySelectorAll(".section-head, .cat-card, .step, .atelier-text, .atelier-images, .sm-card, .contact-text, .contact-form");
  toReveal.forEach(el => el.classList.add("reveal"));
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  toReveal.forEach(el => io.observe(el));
});
