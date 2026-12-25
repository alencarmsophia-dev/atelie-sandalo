/* ==========================================================================
   ATELIÊ SÂNDALO v12 — ENGINE INTERATIVO 60 FPS (MOBILE + DESKTOP)
   Carrossel Horizontal Auto-Deslizante com Pausa no Toque, Parallax Vivo,
   Rabiscos SVG, Antes & Depois, Calendário Real e WhatsApp Direto
   ========================================================================== */
(() => {
  const WA_NUMBER = "5599984731371";
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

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
     1. STICKY HEADER + BARRA DE PROGRESSO + BACK TO TOP + PARALLAX VIVO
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
  const parallaxNodes = Array.from(document.querySelectorAll("[data-parallax-y]"));

  let scrollTick = false;
  const updateOnScroll = () => {
    scrollTick = false;
    const y = window.scrollY || 0;
    const maxY = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(1, Math.max(0, y / maxY));
    header?.classList.toggle("is-stuck", y > 24);
    if (progressBar) progressBar.style.transform = `scaleX(${pct.toFixed(4)})`;
    btt?.classList.toggle("is-visible", y > 320);
    if (bttCircle) bttCircle.style.strokeDashoffset = String(bttCirc * (1 - pct));

    if (!reduced && parallaxNodes.length) {
      const vh = window.innerHeight || 800;
      parallaxNodes.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -60 || rect.top > vh + 60) return;
        const speed = parseFloat(el.dataset.parallaxY || "16");
        const norm = ((rect.top + rect.height * 0.5) / vh - 0.5) * 2;
        el.style.transform = `translate3d(0, ${(norm * speed).toFixed(1)}px, 0)`;
      });
    }
  };
  window.addEventListener("scroll", () => {
    if (!scrollTick) {
      scrollTick = true;
      requestAnimationFrame(updateOnScroll);
    }
  }, { passive: true });
  updateOnScroll();

  btt?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  });

  /* ------------------------------------------------------------------------
     2. MENU MOBILE SLIDE-IN (SEMPRE FECHADO POR PADRÃO)
     ------------------------------------------------------------------------ */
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
  setDrawer(false);

  menuToggle?.addEventListener("click", () => setDrawer(drawer?.hidden ?? true));
  drawerClose?.addEventListener("click", () => setDrawer(false));
  backdrop?.addEventListener("click", () => setDrawer(false));
  drawer?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setDrawer(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setDrawer(false);
  });

  /* ------------------------------------------------------------------------
     3. CARROSSEL HORIZONTAL AUTO-DESLIZANTE (SEM PÍLULAS + PAUSA NO DEDO)
     ------------------------------------------------------------------------ */
  const rail = document.getElementById("treatmentsRail");
  const track = document.getElementById("treatmentsTrack");
  const bookingSelect = document.getElementById("bookingService");

  const selectTreatmentAndScroll = (name) => {
    if (bookingSelect) {
      bookingSelect.value = name;
      bookingSelect.dispatchEvent(new Event("change"));
    }
    const target = document.getElementById("agendar");
    if (target) target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };

  if (bookingSelect) {
    bookingSelect.innerHTML = TREATMENTS.map((t) => `<option value="${t.name}">${t.name} — ${t.price}</option>`).join("");
  }

  const cardMarkup = (t) => `
    <article class="treatment-card">
      <div class="treatment-photo-wrap">
        <picture>
          <source srcset="${t.webp}" type="image/webp" />
          <img src="${t.img}" alt="${t.name}" loading="lazy" width="520" height="550" draggable="false" />
        </picture>
      </div>
      <div class="treatment-body">
        <span class="treatment-cat">${t.category}</span>
        <h3 class="treatment-name">${t.name}</h3>
        <p class="treatment-meta">${t.duration}</p>
        <div class="treatment-price">${t.price}</div>
        <button type="button" class="treatment-cta magnetic" data-pick="${t.name}">Agendar Protocolo</button>
      </div>
    </article>
  `;

  if (rail && track) {
    // Duplicamos o conjunto para loop contínuo e sem salto brusco
    const fullList = [...TREATMENTS, ...TREATMENTS];
    track.innerHTML = fullList.map(cardMarkup).join("");

    track.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-pick]");
      if (btn) selectTreatmentAndScroll(btn.dataset.pick);
    });

    let paused = false;
    let resumeTimer = null;
    let isPointerDown = false;
    let startX = 0;
    let startScroll = 0;

    const pauseBriefly = (ms = 2400) => {
      paused = true;
      clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => {
        if (!isPointerDown) paused = false;
      }, ms);
    };

    // Toque mobile: pausa imediatamente e deixa deslizar livremente com o dedo
    rail.addEventListener("touchstart", () => {
      paused = true;
      clearTimeout(resumeTimer);
    }, { passive: true });
    rail.addEventListener("touchend", () => pauseBriefly(2400), { passive: true });
    rail.addEventListener("touchcancel", () => pauseBriefly(2400), { passive: true });

    // Mouse desktop: hover pausa, arrastar move suavemente
    rail.addEventListener("mouseenter", () => {
      paused = true;
      clearTimeout(resumeTimer);
    });
    rail.addEventListener("mouseleave", () => {
      isPointerDown = false;
      rail.classList.remove("is-dragging");
      pauseBriefly(900);
    });
    rail.addEventListener("mousedown", (e) => {
      if (e.target.closest("button")) return;
      isPointerDown = true;
      paused = true;
      startX = e.pageX;
      startScroll = rail.scrollLeft;
      rail.classList.add("is-dragging");
    });
    window.addEventListener("mousemove", (e) => {
      if (!isPointerDown) return;
      e.preventDefault();
      rail.scrollLeft = startScroll - (e.pageX - startX) * 1.15;
    });
    window.addEventListener("mouseup", () => {
      if (!isPointerDown) return;
      isPointerDown = false;
      rail.classList.remove("is-dragging");
      pauseBriefly(1800);
    });
    rail.addEventListener("wheel", () => pauseBriefly(2200), { passive: true });

    // Auto-glide 60 fps suave (só roda quando a seção está visível na tela)
    let railVisible = true;
    if ("IntersectionObserver" in window) {
      const visObs = new IntersectionObserver((entries) => {
        railVisible = entries[0]?.isIntersecting ?? true;
      }, { threshold: 0.05 });
      visObs.observe(rail);
    }

    let subPixel = 0;
    const glideStep = () => {
      if (!reduced && railVisible && !paused && !isPointerDown && !document.hidden) {
        const half = track.scrollWidth / 2;
        if (half > 200) {
          subPixel += 0.65;
          if (subPixel >= 1) {
            const move = Math.floor(subPixel);
            rail.scrollLeft += move;
            subPixel -= move;
            if (rail.scrollLeft >= half) {
              rail.scrollLeft -= half;
            }
          }
        }
      }
      requestAnimationFrame(glideStep);
    };
    if (!reduced) requestAnimationFrame(glideStep);
  }

  document.querySelectorAll("[data-select-treatment]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      selectTreatmentAndScroll(btn.dataset.selectTreatment);
    });
  });

  /* ------------------------------------------------------------------------
     4. ANTES & DEPOIS INTERATIVO
     ------------------------------------------------------------------------ */
  const baRange = document.getElementById("baRange");
  const baBefore = document.getElementById("baBeforeLayer");
  const baDivider = document.getElementById("baDivider");
  const updateBA = (val) => {
    const pct = Math.min(92, Math.max(8, Number(val) || 50));
    if (baBefore) baBefore.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    if (baDivider) baDivider.style.left = `${pct}%`;
  };
  baRange?.addEventListener("input", (e) => updateBA(e.target.value));
  updateBA(50);

  /* ------------------------------------------------------------------------
     5. CALENDÁRIO REAL + HORÁRIOS + WHATSAPP DIRETO
     ------------------------------------------------------------------------ */
  const calMonthLabel = document.getElementById("calMonthLabel");
  const calDays = document.getElementById("calDays");
  const calPrev = document.getElementById("calPrev");
  const calNext = document.getElementById("calNext");
  const timeSlotsWrap = document.getElementById("timeSlots");
  const bookingName = document.getElementById("bookingName");
  const summaryText = document.getElementById("summaryText");
  const confirmBtn = document.getElementById("confirmBookingBtn");

  const MONTHS_PT = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
  const now = new Date();
  let viewYear = now.getFullYear();
  let viewMonth = now.getMonth();
  let selectedDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  if (selectedDate.getDay() === 0) selectedDate.setDate(selectedDate.getDate() + 1);
  let selectedTime = "10:30";

  const formatDatePT = (d) => `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;

  const updateSummary = () => {
    const svc = bookingSelect ? bookingSelect.value : "HydraGlow Facial";
    if (summaryText) summaryText.textContent = `${svc} · ${formatDatePT(selectedDate)} às ${selectedTime}`;
  };

  const renderCalendar = () => {
    if (!calDays || !calMonthLabel) return;
    calMonthLabel.textContent = `${MONTHS_PT[viewMonth]} ${viewYear}`;
    const firstDay = new Date(viewYear, viewMonth, 1).getDay();
    const totalDays = new Date(viewYear, viewMonth + 1, 0).getDate();
    const todayZero = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    let html = "";
    for (let i = 0; i < firstDay; i++) html += `<span></span>`;
    for (let d = 1; d <= totalDays; d++) {
      const dateObj = new Date(viewYear, viewMonth, d);
      const isPast = dateObj < todayZero;
      const isSunday = dateObj.getDay() === 0;
      const isSel = dateObj.toDateString() === selectedDate.toDateString();
      html += `<button type="button" class="cal-day${isSel ? " is-selected" : ""}" data-day="${d}" ${isPast || isSunday ? "disabled" : ""}>${d}</button>`;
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

  calPrev?.addEventListener("click", () => {
    viewMonth -= 1;
    if (viewMonth < 0) { viewMonth = 11; viewYear -= 1; }
    renderCalendar();
  });
  calNext?.addEventListener("click", () => {
    viewMonth += 1;
    if (viewMonth > 11) { viewMonth = 0; viewYear += 1; }
    renderCalendar();
  });

  timeSlotsWrap?.querySelectorAll(".time-slot").forEach((slot) => {
    slot.addEventListener("click", () => {
      timeSlotsWrap.querySelectorAll(".time-slot").forEach((s) => s.classList.remove("is-active"));
      slot.classList.add("is-active");
      selectedTime = slot.dataset.time || "10:30";
      updateSummary();
    });
  });

  bookingSelect?.addEventListener("change", updateSummary);
  renderCalendar();
  updateSummary();

  confirmBtn?.addEventListener("click", () => {
    const svc = bookingSelect ? bookingSelect.value : "HydraGlow Facial";
    const client = (bookingName?.value || "").trim();
    const saudacao = client ? `Olá! Meu nome é ${client}.` : "Olá!";
    const msg = `${saudacao} Gostaria de agendar *${svc}* no Ateliê Sândalo para o dia *${formatDatePT(selectedDate)}* às *${selectedTime}*.`;
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  });

  /* ------------------------------------------------------------------------
     6. CONSTRUÇÃO MULTIDIRECIONAL NO SCROLL + RABISCOS SVG + CONTADORES
     ------------------------------------------------------------------------ */
  const buildTargets = document.querySelectorAll("[data-construct]");
  if (!reduced && "IntersectionObserver" in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-built");
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -36px 0px" });
    buildTargets.forEach((el) => obs.observe(el));
  } else {
    buildTargets.forEach((el) => el.classList.add("is-built"));
  }

  // Contadores KPI animados
  const counters = document.querySelectorAll("[data-count-to]");
  if (counters.length) {
    const animateCounter = (el) => {
      const target = Number(el.dataset.countTo || 0);
      const suffix = el.dataset.suffix || "";
      if (reduced) { el.textContent = `${target}${suffix}`; return; }
      const dur = 1250;
      const start = performance.now();
      const step = (nowTs) => {
        const t = Math.min(1, (nowTs - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if ("IntersectionObserver" in window) {
      const cObs = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          animateCounter(en.target);
          cObs.unobserve(en.target);
        });
      }, { threshold: 0.4 });
      counters.forEach((c) => cObs.observe(c));
    } else {
      counters.forEach(animateCounter);
    }
  }

  /* ------------------------------------------------------------------------
     7. EFEITO RIPPLE + MOLA + DESTAQUE NO CENTRO DA TELA (MOBILE)
     ------------------------------------------------------------------------ */
  document.addEventListener("pointerdown", (e) => {
    const btn = e.target.closest(".magnetic, .treatment-cta");
    if (!btn) return;
    btn.classList.add("is-pressed");
    setTimeout(() => btn.classList.remove("is-pressed"), 180);

    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const rip = document.createElement("span");
    rip.className = "pm-ripple";
    rip.style.width = `${size}px`;
    rip.style.height = `${size}px`;
    rip.style.left = `${e.clientX - rect.left - size / 2}px`;
    rip.style.top = `${e.clientY - rect.top - size / 2}px`;
    btn.appendChild(rip);
    setTimeout(() => rip.remove(), 650);
  });

  // Destaque no card focado no centro da tela no celular
  if (!finePointer && !reduced) {
    const cards = Array.from(document.querySelectorAll(".pm-card"));
    let focusTick = false;
    const updateFocus = () => {
      focusTick = false;
      const mid = window.innerHeight * 0.5;
      let best = null;
      let bestDist = Infinity;
      cards.forEach((c) => {
        const r = c.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) return;
        const d = Math.abs(r.top + r.height * 0.5 - mid);
        if (d < bestDist) { bestDist = d; best = c; }
      });
      cards.forEach((c) => c.classList.toggle("mob-focus", c === best));
    };
    window.addEventListener("scroll", () => {
      if (!focusTick) { focusTick = true; requestAnimationFrame(updateFocus); }
    }, { passive: true });
    updateFocus();
  }

  // Cursor customizado (somente desktop)
  if (finePointer && !reduced) {
    const ring = document.createElement("div");
    const dot = document.createElement("div");
    ring.className = "pm-cursor-ring";
    dot.className = "pm-cursor-dot";
    document.body.append(ring, dot);
    let mx = -100, my = -100, rx = -100, ry = -100;
    window.addEventListener("mousemove", (e) => {
      mx = e.clientX; my = e.clientY;
      ring.classList.add("is-visible");
      dot.classList.add("is-visible");
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
    }, { passive: true });
    document.addEventListener("mouseover", (e) => {
      ring.classList.toggle("is-hover", Boolean(e.target.closest("a, button, select, input, .treatment-card")));
    });
    const loop = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
})();
