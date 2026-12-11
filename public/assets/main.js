(() => {
  const doc = document.documentElement;
  doc.classList.add("js");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Header: sólido al hacer scroll, se oculta al bajar */
  const header = document.querySelector(".header");
  let lastY = 0;
  const onScroll = () => {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle("solido", y > 60);
      header.classList.toggle("oculto", y > 400 && y > lastY && !document.body.classList.contains("menu-abierto"));
    }
    lastY = y;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Menú móvil */
  const menuBtn = document.querySelector(".menu-btn");
  if (menuBtn) {
    const close = () => { document.body.classList.remove("menu-abierto"); menuBtn.setAttribute("aria-expanded", "false"); };
    menuBtn.addEventListener("click", () => {
      const open = document.body.classList.toggle("menu-abierto");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    document.querySelectorAll(".nav a").forEach(a => a.addEventListener("click", close));
    document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  }

  /* Revelado progresivo */
  const items = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("on"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -10% 0px" });
    items.forEach(el => io.observe(el));
  } else {
    items.forEach(el => el.classList.add("on"));
  }

  /* Manifiesto: palabras que aparecen al avanzar */
  const mani = document.querySelector("[data-manifiesto]");
  if (mani && !reduce) {
    const words = mani.textContent.trim().split(/\s+/);
    mani.innerHTML = words.map(w => `<span class="w">${w}</span>`).join(" ");
    const spans = [...mani.querySelectorAll(".w")];
    const update = () => {
      const r = mani.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      const n = Math.round(p * spans.length);
      spans.forEach((s, i) => s.classList.toggle("on", i < n));
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* Hero: 3 escenas (material, recorrido, persona) con pausa */
  const hero = document.querySelector("[data-escenas]");
  if (hero) {
    const escenas = [...hero.querySelectorAll(".hero-escena")];
    const dots = [...document.querySelectorAll("[data-dot]")];
    const pausa = document.querySelector("[data-pausa-hero]");
    let i = 0, timer = null;
    const show = n => {
      i = (n + escenas.length) % escenas.length;
      escenas.forEach((e, k) => e.classList.toggle("activa", k === i));
      dots.forEach((d, k) => d.setAttribute("aria-current", String(k === i)));
    };
    const play = () => { stop(); timer = setInterval(() => show(i + 1), 6000); if (pausa) { pausa.textContent = "Pausar"; pausa.setAttribute("aria-pressed", "false"); } };
    const stop = () => { clearInterval(timer); timer = null; };
    dots.forEach((d, k) => d.addEventListener("click", () => { show(k); if (timer) play(); }));
    if (pausa) pausa.addEventListener("click", () => {
      if (timer) { stop(); pausa.textContent = "Reproducir"; pausa.setAttribute("aria-pressed", "true"); } else play();
    });
    show(0);
    if (!reduce) play(); else if (pausa) { pausa.textContent = "Reproducir"; pausa.setAttribute("aria-pressed", "true"); }
  }

  /* Franja de proyectos: panel activo se expande, rota solo */
  const franja = document.querySelector("[data-franja]");
  if (franja) {
    const panels = [...franja.querySelectorAll(".panel")];
    const dots = [...document.querySelectorAll("[data-franja-dot]")];
    const pausa = document.querySelector("[data-franja-pausa]");
    let cur = 0, timer = null, hold = false, userPaused = reduce;
    const set = n => {
      cur = (n + panels.length) % panels.length;
      panels.forEach((p, k) => p.classList.toggle("activo", k === cur));
      dots.forEach((d, k) => d.setAttribute("aria-current", String(k === cur)));
    };
    const tick = () => { if (!hold && !userPaused) set(cur + 1); };
    const start = () => { clearInterval(timer); timer = setInterval(tick, 3800); };
    panels.forEach((p, k) => {
      p.addEventListener("mouseenter", () => { hold = true; set(k); });
      p.addEventListener("focus", () => { hold = true; set(k); });
      p.addEventListener("click", e => { if (k !== cur) { e.preventDefault(); hold = true; set(k); } });
    });
    franja.addEventListener("mouseleave", () => { hold = false; start(); });
    franja.addEventListener("focusout", e => { if (!franja.contains(e.relatedTarget)) { hold = false; start(); } });
    dots.forEach((d, k) => d.addEventListener("click", () => { set(k); start(); }));
    const label = () => { if (pausa) { pausa.textContent = userPaused ? "Reproducir" : "Pausar"; pausa.setAttribute("aria-pressed", String(userPaused)); } };
    if (pausa) pausa.addEventListener("click", () => { userPaused = !userPaused; label(); start(); });
    label(); start();
  }

  /* Línea de palabras: pausa */
  document.querySelectorAll("[data-pausa-palabras]").forEach(btn => {
    const band = btn.closest(".palabras");
    if (reduce) { band.classList.add("pausado"); btn.textContent = "Reproducir"; }
    btn.addEventListener("click", () => {
      const p = band.classList.toggle("pausado");
      btn.textContent = p ? "Reproducir" : "Pausar";
      btn.setAttribute("aria-pressed", String(p));
    });
  });

  /* Filtros de proyectos */
  const filtros = document.querySelector("[data-filtros]");
  if (filtros) {
    const casos = [...document.querySelectorAll("[data-cats]")];
    const apply = cat => {
      filtros.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.f === cat)));
      casos.forEach(c => { c.hidden = cat !== "todos" && !c.dataset.cats.split(" ").includes(cat); });
    };
    filtros.addEventListener("click", e => {
      const b = e.target.closest("button");
      if (!b) return;
      apply(b.dataset.f);
      history.replaceState(null, "", b.dataset.f === "todos" ? location.pathname : `#${b.dataset.f}`);
    });
    const initial = location.hash.slice(1);
    apply(filtros.querySelector(`[data-f="${initial}"]`) ? initial : "todos");
  }

  /* Formulario de contacto (Netlify Forms; confirmación en pantalla) */
  document.querySelectorAll("form[data-contacto]").forEach(form => {
    const params = new URLSearchParams(location.search);
    const tipo = params.get("tipo");
    if (tipo && form.tipo) form.tipo.value = tipo;
    form.addEventListener("submit", async e => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const btn = form.querySelector("[type=submit]");
      if (document.body.hasAttribute("data-preview")) {
        form.classList.add("enviado");
        const ok = form.nextElementSibling;
        if (ok) ok.querySelector("p").textContent = "Vista previa: el formulario se activa cuando la web se publique en Netlify. Nada fue enviado.";
        return;
      }
      btn.disabled = true; btn.textContent = "Enviando…";
      try {
        const res = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams(new FormData(form)).toString(),
        });
        if (!res.ok) throw new Error(res.status);
        form.classList.add("enviado");
        if (window.gtag) window.gtag("event", "consulta_enviada", { tipo: form.tipo ? form.tipo.value : "" });
      } catch (err) {
        btn.disabled = false; btn.textContent = "Enviar consulta";
        alert("No pudimos enviar el formulario. Escribinos por WhatsApp o Instagram y te respondemos.");
      }
    });
  });

  /* Año en footer */
  document.querySelectorAll("[data-anio]").forEach(el => (el.textContent = new Date().getFullYear()));
})();
