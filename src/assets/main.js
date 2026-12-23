(() => {
  const doc = document.documentElement;
  doc.classList.add("js");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


  /* Intro de carga: frase → capas que se apilan y crecen → logo → abre la web */
  const intro = document.querySelector(".intro");
  if (intro && doc.classList.contains("con-intro")) {
    const capas = [...intro.querySelectorAll(".capa")];
    const n = capas.length;
    const ancho = window.innerWidth >= window.innerHeight;
    // Tamaño y posición: crecen hasta llenar el marco; el desvío se achica al crecer
    capas.forEach((c, i) => {
      const p = Math.pow(i / (n - 1), 1.6);
      const w = ancho ? 22 + p * 78 : 46 + p * 54;
      const h = ancho ? 40 + p * 60 : 34 + p * 66;
      const jx = (i % 2 ? 1 : -1) * (1 - p) * (6 + (i * 7) % 9);
      const jy = (i % 3 - 1) * (1 - p) * 7;
      c.style.setProperty("--w", w + "%");
      c.style.setProperty("--h", h + "%");
      c.style.setProperty("--l", Math.max(0, Math.min(100 - w, (100 - w) / 2 + jx)) + "%");
      c.style.setProperty("--t", Math.max(0, Math.min(100 - h, (100 - h) / 2 + jy - (1 - p) * 6)) + "%");
    });
    const timers = [];
    const at = (ms, fn) => timers.push(setTimeout(fn, ms));
    let cerrado = false;
    const cerrar = () => {
      if (cerrado) return; cerrado = true;
      timers.forEach(clearTimeout);
      intro.classList.add("sale");
      doc.classList.remove("con-intro-lock");
      setTimeout(() => { doc.classList.remove("con-intro"); intro.remove(); window.dispatchEvent(new Event("scroll")); }, 1000);
    };
    const T0 = 1050, STEP = 175;
    at(T0, () => intro.classList.add("capas-on"));
    capas.forEach((c, i) => at(T0 + i * STEP, () => c.classList.add("on")));
    const tLogo = T0 + n * STEP + 380;
    at(tLogo, () => intro.classList.add("logo-on"));
    at(tLogo + 1500, cerrar);
    intro.querySelector(".intro-saltar").addEventListener("click", cerrar);
    document.addEventListener("keydown", e => { if (e.key === "Escape") cerrar(); });
  }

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


  /* Trazos a mano: se dibujan al entrar en pantalla */
  const dibujos = document.querySelectorAll(".boceto, .subrayado, .composicion");
  if ("IntersectionObserver" in window) {
    const ioD = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add(en.target.classList.contains("composicion") ? "on" : "dibujar");
      // retrasa cada trazo para que se dibuje en secuencia
      en.target.querySelectorAll("path").forEach((p, i) => (p.style.transitionDelay = (i * 0.12) + "s"));
      ioD.unobserve(en.target);
    }), { threshold: 0.35 });
    dibujos.forEach(el => ioD.observe(el));
  } else dibujos.forEach(el => el.classList.add("dibujar", "on"));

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
        if (window.medir) window.medir.consulta(form.tipo ? form.tipo.value : "");
      } catch (err) {
        btn.disabled = false; btn.textContent = "Enviar consulta";
        alert("No pudimos enviar el formulario. Escribinos por WhatsApp o Instagram y te respondemos.");
      }
    });
  });

  /* Medición: visitas propias (sin cookies) + Google Analytics y Meta Pixel con consentimiento */
  const M = window.MEDICION || {};
  const enviar = datos => {
    if (!M.activo) return;
    const body = JSON.stringify(datos);
    if (navigator.sendBeacon) navigator.sendBeacon("/api/track", new Blob([body], { type: "application/json" }));
    else fetch("/api/track", { method: "POST", body, keepalive: true }).catch(() => {});
  };
  const qs = new URLSearchParams(location.search);
  enviar({ t: "pv", p: location.pathname, r: document.referrer, u: qs.get("utm_source") || "", w: window.innerWidth });

  const cargarPixeles = () => {
    if (M.ga4 && !window.gtag) {
      const s = document.createElement("script"); s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + M.ga4; document.head.appendChild(s);
      window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); };
      gtag("js", new Date()); gtag("config", M.ga4);
    }
    if (M.meta && !window.fbq) {
      !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
      fbq("init", M.meta); fbq("track", "PageView");
      if (/^\/proyectos\/[^/]+/.test(location.pathname)) fbq("track", "ViewContent", { content_name: document.title });
    }
  };
  const consent = document.querySelector(".consent");
  if (consent && M.activo) {
    let pref = null; try { pref = localStorage.getItem("ma-consent"); } catch (e) {}
    if (pref === "si") cargarPixeles();
    else if (pref !== "no") {
      consent.hidden = false;
      const elegir = v => { try { localStorage.setItem("ma-consent", v); } catch (e) {} consent.hidden = true; if (v === "si") cargarPixeles(); };
      consent.querySelector(".consent-si").addEventListener("click", () => elegir("si"));
      consent.querySelector(".consent-no").addEventListener("click", () => elegir("no"));
    }
  }

  const evento = (n, ga, meta) => {
    enviar({ t: "ev", n, p: location.pathname });
    if (window.gtag && ga) gtag("event", ga);
    if (window.fbq && meta) fbq("track", meta);
  };
  window.medir = {
    consulta: tipo => {
      if (window.gtag) gtag("event", "generate_lead", { tipo });
      if (window.fbq) fbq("track", "Lead", { content_category: tipo });
    },
  };
  document.addEventListener("click", e => {
    const a = e.target.closest("a[href]");
    if (!a) return;
    const h = a.getAttribute("href");
    if (/wa\.me|whatsapp/.test(h)) evento("whatsapp", "contacto_whatsapp", "Contact");
    else if (h.startsWith("mailto:")) evento("email", "contacto_email", "Contact");
    else if (/instagram\.com/.test(h)) evento("instagram", "click_instagram");
  });

  /* Año en footer */
  document.querySelectorAll("[data-anio]").forEach(el => (el.textContent = new Date().getFullYear()));
})();
