/* ==========================================================================
   ATELIÊ SÂNDALO v10 — ENGINE INTERATIVO & ANIMAÇÕES 60 FPS (MOBILE + DESKTOP)
   ========================================================================== */
(() => {
  const WA_NUMBER = "5599984731371";
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const isTouch = !finePointer;

  const TREATMENTS = [
    {
      id: "hydraglow",
      name: "HydraGlow Facial",
      category: "Facial",
      duration: "60 min · Hidratação Profunda",
      price: "R$ 240",
      img: "assets/img/protocolo-facial.jpg",
      webp: "assets/img/protocolo-facial.webp"
    },
    {
      id: "lashlift",
      name: "Lash Lift & Tint",
      category: "Cílios & Sobrancelhas",
      duration: "45 min · Curvatura Natural",
      price: "R$ 150",
      img: "assets/img/protocolo-cilios.jpg",
      webp: "assets/img/protocolo-cilios.webp"
    },
    {
      id: "laser",
      name: "Depilação a Laser",
      category: "Corporal",
      duration: "Sessão confortável · Alta precisão",
      price: "A partir de R$ 120",
      img: "assets/img/protocolo-laser-pernas.jpg",
      webp: "assets/img/protocolo-laser-pernas.webp"
    },
    {
      id: "signature",
      name: "Ritual Sândalo Signature",
      category: "Facial",
      duration: "75 min · Luminosidade & Massagem",
      price: "R$ 290",
      img: "assets/img/ritual-skincare.jpg",
      webp: "assets/img/ritual-skincare.webp"
    },
    {
      id: "brow",
      name: "Brow Lamination",
      category: "Cílios & Sobrancelhas",
      duration: "45 min · Alinhamento & Nutrição",
      price: "R$ 140",
      img: "assets/img/protocolo-brow.jpg",
      webp: "assets/img/protocolo-brow.webp"
    },
    {
      id: "led",
      name: "LEDterapia Renovadora",
      category: "Facial",
      duration: "50 min · Colágeno & Calma",
      price: "R$ 190",
      img: "assets/img/protocolo-led.jpg",
      webp: "assets/img/protocolo-led.webp"
    },
    {
      id: "massagem",
      name: "Drenagem & Modeladora",
      category: "Corporal",
      duration: "60 min · Leveza Corporal",
      price: "R$ 180",
      img: "assets/img/protocolo-massagem.jpg",
      webp: "assets/img/protocolo-massagem.webp"
    },
    {
      id: "pedras",
      name: "Spa Pedras Quentes",
      category: "Spa",
      duration: "70 min · Relaxamento Profundo",
      price: "R$ 230",
      img: "assets/img/protocolo-pedras.jpg",
      webp: "assets/img/protocolo-pedras.webp"
    }
  ];

  /* ------------------------------------------------------------------------
     1. STICKY HEADER + BARRA DE PROGRESSO + BACK TO TOP
     ------------------------------------------------------------------------ */
  const header = document.getElementById("siteHeader");
  const progressBar = document.getElementById("readingProgressBar");
  const btt = document.getElementById("backToTop");
  const bttCircle = btt?.querySelector("circle");
  const bttCirc = 2 * Math.PI * 21;
  if (bttCircle) {
    bttCircle.style.strokeDasharray = String(bttCirc);
    bttCircle.style.strokeDashoffset = String(bttCirc);
  }

  const onScrollChrome = () => {
    const y = window.scrollY || 0;
    const maxY = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(1, Math.max(0, y / maxY));
    header?.classList.toggle("is-stuck", y > 24);
    if (progressBar) progressBar.style.transform = `scaleX(${pct.toFixed(4)})`;
    btt?.classList.toggle("is-visible", y > 320);
    if (bttCircle) bttCircle.style.strokeDashoffset = String(bttCirc * (1 - pct));
  };
  window.addEventListener("scroll", onScrollChrome, { passive: true });
  onScrollChrome();

  btt?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  });

  /* ------------------------------------------------------------------------
     2. DROPDOWN DESKTOP + MENU MOBILE COM ACCORDION ANIMADO
     ------------------------------------------------------------------------ */
  const dd = document.getElementById("desktopDropdown");
  if (dd) {
    const trig = dd.querySelector(".dd-trigger");
    let ddTimer = null;
    const setDd = (open) => {
      clearTimeout(ddTimer);
      dd.classList.toggle("is-open", open);
      trig?.setAttribute("aria-expanded", String(open));
    };
    trig?.addEventListener("click", (e) => { e.stopPropagation(); setDd(!dd.classList.contains("is-open")); });
    if (finePointer) {
      dd.addEventListener("mouseenter", () => setDd(true));
      dd.addEventListener("mouseleave", () => { ddTimer = setTimeout(() => setDd(false), 160); });
    }
    document.addEventListener("click", (e) => { if (!dd.contains(e.target)) setDd(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setDd(false); });
  }

  const menuToggle = document.getElementById("menuToggle");
  const drawer = document.getElementById("mobileDrawer");
  const backdrop = document.getElementById("mobileBackdrop");
  const drawerClose = document.getElementById("drawerClose");
  const setDrawer = (open) => {
    if (!drawer || !backdrop) return;
    drawer.hidden = !open;
    backdrop.hidden = !open;
    menuToggle?.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  };
  menuToggle?.addEventListener("click", () => setDrawer(drawer?.hidden ?? true));
  drawerClose?.addEventListener("click", () => setDrawer(false));
  backdrop?.addEventListener("click", () => setDrawer(false));
  drawer?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setDrawer(false)));

  const mobAcc = document.getElementById("mobAccordion");
  mobAcc?.querySelector(".mob-acc-trigger")?.addEventListener("click", () => {
    const open = !mobAcc.classList.contains("is-open");
    mobAcc.classList.toggle("is-open", open);
    mobAcc.querySelector(".mob-acc-trigger")?.setAttribute("aria-expanded", String(open));
  });

  /* ------------------------------------------------------------------------
     3. SMOOTH SCROLLING COM COMPENSAÇÃO DO HEADER
     ------------------------------------------------------------------------ */
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const hash = a.getAttribute("href");
    if (!hash || hash.length < 2) return;
    const target = document.querySelector(hash);
    if (!target) return;
    e.preventDefault();
    const offset = header ? Math.min(header.offsetHeight + 14, 100) : 76;
    window.scrollTo({ top: Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset), behavior: reduced ? "auto" : "smooth" });
  });

  /* ------------------------------------------------------------------------
     4. CATÁLOGO DE TRATAMENTOS + FILTRO + PRÉ-SELEÇÃO NA AGENDA
     ------------------------------------------------------------------------ */
  const grid = document.getElementById("treatmentsGrid");
  const filterTabs = document.querySelectorAll(".filter-tab");
  const bookingSelect = document.getElementById("bookingService");
  let activeCat = "Todos";
  const favs = new Set();

  if (bookingSelect) {
    bookingSelect.innerHTML = TREATMENTS.map((t) => `<option value="${t.name}">${t.name} — ${t.price}</option>`).join("");
  }

  const selectTreatmentForBooking = (name) => {
    if (bookingSelect) {
      bookingSelect.value = name;
      updateSummary();
    }
    const sec = document.getElementById("agendar");
    if (sec) {
      const offset = header ? header.offsetHeight + 12 : 76;
      window.scrollTo({ top: Math.max(0, sec.getBoundingClientRect().top + window.scrollY - offset), behavior: reduced ? "auto" : "smooth" });
    }
  };

  const renderTreatments = () => {
    if (!grid) return;
    const list = activeCat === "Todos" ? TREATMENTS : TREATMENTS.filter((t) => t.category === activeCat);
    grid.innerHTML = list.map((t, i) => `
      <article class="pm-card treatment-card" data-construct="rise" style="--stagger:${(i % 4) * 65}ms">
        <div class="t-media">
          <picture>
            <source srcset="${t.webp}" type="image/webp" />
            <img src="${t.img}" alt="${t.name}" width="600" height="525" loading="lazy" decoding="async" />
          </picture>
          <button type="button" class="t-fav ${favs.has(t.id) ? "is-fav" : ""}" data-fav="${t.id}" aria-label="Favoritar ${t.name}">&#9829;</button>
        </div>
        <span class="t-cat">${t.category}</span>
        <h3 class="t-name">${t.name}</h3>
        <p class="t-meta">${t.duration}</p>
        <div class="t-price">${t.price}</div>
        <button type="button" class="t-book-btn" data-book-name="${t.name}">Agendar Protocolo</button>
      </article>
    `).join("");

    grid.querySelectorAll("[data-fav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.fav;
        if (favs.has(id)) favs.delete(id);
        else favs.add(id);
        btn.classList.toggle("is-fav", favs.has(id));
      });
    });

    grid.querySelectorAll("[data-book-name]").forEach((btn) => {
      btn.addEventListener("click", () => selectTreatmentForBooking(btn.dataset.bookName));
    });

    bindConstructables(grid);
    bindInteractiveCards(grid);
  };

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeCat = tab.dataset.cat || "Todos";
      filterTabs.forEach((b) => {
        const on = b === tab;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", String(on));
      });
      renderTreatments();
    });
  });

  document.querySelectorAll("[data-filter-jump]").forEach((a) => {
    a.addEventListener("click", () => {
      const cat = a.dataset.filterJump || "Todos";
      const match = [...filterTabs].find((b) => b.dataset.cat === cat);
      if (match) match.click();
    });
  });

  document.querySelectorAll("[data-select-treatment]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      selectTreatmentForBooking(el.dataset.selectTreatment);
    });
  });

  /* ------------------------------------------------------------------------
     5. ANTES & DEPOIS INTERATIVO (MOUSE + DEDO NO CELULAR)
     ------------------------------------------------------------------------ */
  const baRange = document.getElementById("baRange");
  const baBefore = document.getElementById("baBeforeLayer");
  const baDivider = document.getElementById("baDivider");
  const updateBA = (val) => {
    if (!baBefore || !baDivider) return;
    baBefore.style.clipPath = `inset(0 ${100 - val}% 0 0)`;
    baDivider.style.left = `${val}%`;
  };
  baRange?.addEventListener("input", () => updateBA(Number(baRange.value)));
  updateBA(50);

  /* ------------------------------------------------------------------------
     6. CALENDÁRIO INTERATIVO + HORÁRIOS + WHATSAPP DIRETO
     ------------------------------------------------------------------------ */
  const MONTHS_PT = ["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
  const now = new Date();
  let viewYear = now.getFullYear();
  let viewMonth = now.getMonth();
  let selectedDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  let selectedTime = "10:30";

  const calLabel = document.getElementById("calMonthLabel");
  const calDays = document.getElementById("calDays");
  const summaryText = document.getElementById("summaryText");
  const bookingName = document.getElementById("bookingName");

  const formatDatePt = (d) => `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;

  function updateSummary() {
    if (!summaryText) return;
    const svc = bookingSelect?.value || "HydraGlow Facial";
    summaryText.textContent = `${svc} · ${formatDatePt(selectedDate)} às ${selectedTime}`;
  }

  const renderCalendar = () => {
    if (!calDays || !calLabel) return;
    calLabel.textContent = `${MONTHS_PT[viewMonth]} ${viewYear}`;
    const firstDay = new Date(viewYear, viewMonth, 1).getDay();
    const totalDays = new Date(viewYear, viewMonth + 1, 0).getDate();
    const todayZero = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    let html = "";
    for (let i = 0; i < firstDay; i++) html += `<span></span>`;
    for (let d = 1; d <= totalDays; d++) {
      const dt = new Date(viewYear, viewMonth, d);
      const past = dt < todayZero;
      const isSel = dt.toDateString() === selectedDate.toDateString();
      html += `<button type="button" class="cal-day ${isSel ? "is-selected" : ""}" data-day="${d}" ${past ? "disabled" : ""}>${d}</button>`;
    }
    calDays.innerHTML = html;
    calDays.querySelectorAll(".cal-day:not(:disabled)").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedDate = new Date(viewYear, viewMonth, Number(btn.dataset.day));
        renderCalendar();
        updateSummary();
      });
    });
  };

  document.getElementById("calPrev")?.addEventListener("click", () => {
    viewMonth -= 1;
    if (viewMonth < 0) { viewMonth = 11; viewYear -= 1; }
    renderCalendar();
  });
  document.getElementById("calNext")?.addEventListener("click", () => {
    viewMonth += 1;
    if (viewMonth > 11) { viewMonth = 0; viewYear += 1; }
    renderCalendar();
  });

  document.querySelectorAll(".time-slot").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedTime = btn.dataset.time || "10:30";
      document.querySelectorAll(".time-slot").forEach((b) => b.classList.toggle("is-active", b === btn));
      updateSummary();
    });
  });

  bookingSelect?.addEventListener("change", updateSummary);

  document.getElementById("confirmBookingBtn")?.addEventListener("click", () => {
    const svc = bookingSelect?.value || "HydraGlow Facial";
    const client = (bookingName?.value || "").trim();
    const hello = client ? `Olá! Meu nome é ${client}.` : "Olá!";
    const msg = `${hello} Gostaria de agendar no Ateliê Sândalo:\n\n• Tratamento: ${svc}\n• Data: ${formatDatePt(selectedDate)}\n• Horário: ${selectedTime}\n\nPodemos confirmar?`;
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  });

  renderCalendar();
  updateSummary();

  /* ------------------------------------------------------------------------
     7. ANIMAÇÕES QUE SE CONSTROEM AO ROLAR (SVG DRAW + CURTAIN + CONTADORES)
     ------------------------------------------------------------------------ */
  const constructIO = ("IntersectionObserver" in window && !reduced)
    ? new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-built");
            constructIO.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: "0px 0px -24px 0px" })
    : null;

  function bindConstructables(root = document) {
    root.querySelectorAll("[data-construct]").forEach((el, idx) => {
      if (el.classList.contains("is-built")) return;
      if (!el.style.getPropertyValue("--stagger")) {
        el.style.setProperty("--stagger", `${(idx % 4) * 70}ms`);
      }
      if (constructIO) constructIO.observe(el);
      else el.classList.add("is-built");
    });
  }
  bindConstructables();
  // Garante Hero construída imediatamente
  requestAnimationFrame(() => {
    document.querySelectorAll(".hero-section [data-construct]").forEach((el) => el.classList.add("is-built"));
  });

  // Contadores animados (7+, 2K+, 98%)
  const statNums = document.querySelectorAll("[data-count-to]");
  if (statNums.length) {
    const animateCounter = (el) => {
      const target = Number(el.dataset.countTo || 0);
      const suffix = el.dataset.suffix || "";
      const startT = performance.now();
      const dur = 1200;
      const tick = (t) => {
        const p = Math.min(1, (t - startT) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    if ("IntersectionObserver" in window && !reduced) {
      const cIO = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            animateCounter(e.target);
            cIO.unobserve(e.target);
          }
        });
      }, { threshold: 0.4 });
      statNums.forEach((el) => cIO.observe(el));
    } else {
      statNums.forEach((el) => { el.textContent = `${el.dataset.countTo}${el.dataset.suffix || ""}`; });
    }
  }

  /* ------------------------------------------------------------------------
     8. MAGNETIC + TAP LIGHT RIPPLE + TOUCH/CURSOR SPOTLIGHT + TILT 3D + FOCO MOBILE
     ------------------------------------------------------------------------ */
  const spawnRipple = (btn, x, y) => {
    if (reduced) return;
    const r = btn.getBoundingClientRect();
    const size = Math.max(r.width, r.height) * 0.9;
    const sp = document.createElement("span");
    sp.className = "pm-ripple";
    sp.style.width = `${size}px`;
    sp.style.height = `${size}px`;
    sp.style.left = `${x - r.left - size / 2}px`;
    sp.style.top = `${y - r.top - size / 2}px`;
    btn.appendChild(sp);
    setTimeout(() => sp.remove(), 650);
  };

  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("pointerdown", (e) => {
      btn.classList.add("is-pressed");
      spawnRipple(btn, e.clientX, e.clientY);
    });
    const rel = () => btn.classList.remove("is-pressed");
    btn.addEventListener("pointerup", rel);
    btn.addEventListener("pointercancel", rel);
    btn.addEventListener("pointerleave", () => { rel(); btn.style.transform = ""; });
    if (finePointer && !reduced) {
      btn.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        btn.style.transform = `translate3d(${(dx * 6).toFixed(1)}px, ${(dy * 5).toFixed(1)}px, 0)`;
      });
    }
  });

  const mobileCards = new Set();
  function bindInteractiveCards(root = document) {
    root.querySelectorAll(".pm-card").forEach((card) => {
      if (card.dataset.pmBound) return;
      card.dataset.pmBound = "1";
      const tiltOk = !card.classList.contains("booking-shell");
      if (isTouch) mobileCards.add(card);

      const moveLight = (cx, cy, mult = 1) => {
        const r = card.getBoundingClientRect();
        if (!r.width || !r.height) return;
        card.style.setProperty("--mx", `${(cx - r.left).toFixed(1)}px`);
        card.style.setProperty("--my", `${(cy - r.top).toFixed(1)}px`);
        if (tiltOk && !reduced) {
          const rx = (((cy - r.top) / r.height - 0.5) * -6.5 * mult).toFixed(2);
          const ry = (((cx - r.left) / r.width - 0.5) * 7.5 * mult).toFixed(2);
          card.style.transform = `perspective(950px) rotateX(${rx}deg) rotateY(${ry}deg) translate3d(0, -3px, 0)`;
        }
      };

      if (finePointer) {
        card.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") card.classList.add("spot-on"); });
        card.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") moveLight(e.clientX, e.clientY, 1); });
        card.addEventListener("pointerleave", () => { card.classList.remove("spot-on"); if (tiltOk) card.style.transform = ""; });
      }

      card.addEventListener("pointerdown", (e) => {
        if (e.pointerType === "mouse") return;
        card.classList.add("spot-on");
        moveLight(e.clientX, e.clientY, 0.7);
      });
      const endT = (e) => {
        if (e && e.pointerType === "mouse") return;
        if (tiltOk) card.style.transform = "";
        setTimeout(() => card.classList.remove("spot-on"), 260);
      };
      card.addEventListener("pointerup", endT);
      card.addEventListener("pointercancel", endT);
    });
  }

  renderTreatments();
  bindInteractiveCards();

  // Varredura de luz e foco de profundidade perceptível no celular ao rolar
  if (isTouch && !reduced) {
    let raf = null;
    const scanMobile = () => {
      raf = null;
      const vh = window.innerHeight;
      const center = vh * 0.48;
      let winner = null, minDist = Infinity;
      mobileCards.forEach((c) => {
        const r = c.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh || !r.width) { c.classList.remove("mob-focus"); return; }
        const prog = Math.min(1, Math.max(0, 1 - r.top / vh));
        if (!c.classList.contains("spot-on")) {
          c.style.setProperty("--mx", `${(18 + prog * 64).toFixed(1)}%`);
          c.style.setProperty("--my", `${(16 + prog * 56).toFixed(1)}%`);
        }
        const d = Math.abs(r.top + r.height * 0.5 - center);
        if (d < minDist && d < vh * 0.34) { minDist = d; winner = c; }
      });
      mobileCards.forEach((c) => c.classList.toggle("mob-focus", c === winner));
    };
    window.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(scanMobile); }, { passive: true });
    setTimeout(scanMobile, 500);
  }

  // Custom Cursor (Desktop)
  if (finePointer && !reduced) {
    const ring = document.createElement("div");
    const dot = document.createElement("div");
    ring.className = "pm-cursor-ring";
    dot.className = "pm-cursor-dot";
    document.body.append(ring, dot);
    let mx = -100, my = -100, rx = -100, ry = -100, cid = null;
    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate3d(${rx.toFixed(1)}px,${ry.toFixed(1)}px,0)`;
      dot.style.transform = `translate3d(${mx.toFixed(1)}px,${my.toFixed(1)}px,0)`;
      if (Math.abs(mx - rx) > 0.2 || Math.abs(my - ry) > 0.2) cid = requestAnimationFrame(loop);
      else cid = null;
    };
    document.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      mx = e.clientX; my = e.clientY;
      const inp = e.target.closest("input, textarea, select");
      ring.classList.toggle("is-visible", !inp);
      dot.classList.toggle("is-visible", !inp);
      ring.classList.toggle("is-hover", Boolean(e.target.closest("a, button, .pm-card")) && !inp);
      if (!cid) cid = requestAnimationFrame(loop);
    }, { passive: true });
    document.addEventListener("mouseleave", () => { ring.classList.remove("is-visible"); dot.classList.remove("is-visible"); });
  }
})();
