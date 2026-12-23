/* ==========================================================================
   ATELIÊ SÂNDALO v3 — INTERACTIVE ENGINE
   - Floating Morphing Header
   - Hero Story Cover Auto-Cycle + Tap Controls
   - 2 Smooth Auto-Gliding + Finger/Mouse Draggable Infinite Carousels
   - 12-Protocol Filterable Catalog + Bottom-Sheet Editorial Modal
   - Floating "Meu Ritual" Concierge Drawer with Live Price/Duration + WhatsApp
   - Interactive Before/After Slider + Scroll-Driven Gold Timeline
   - Full-Screen Swipeable Lightbox + LGPD Modal
   ========================================================================== */

(() => {
  'use strict';

  const WA_NUMBER = '5599984731371';

  const PROCEDURES = [
    // FACIAL (3)
    {
      id: 'limpeza-profunda',
      cat: 'facial',
      catLabel: 'Estética Facial',
      pillLabel: 'Facial',
      title: 'Limpeza de Pele Botânica',
      short: 'Desobstrução suave com vapor de ozônio, extração atraumática e máscara calmante.',
      desc: 'Protocolo completo para renovar a textura da pele sem marcas ou vermelhidão excessiva, combinando emolientes naturais, LED terapêutico e hidratação restauradora.',
      price: 190,
      duration: 75,
      freq: 'A cada 30–45 dias',
      ideal: 'Todos os tipos de pele',
      img: 'assets/img/protocolo-facial.webp',
      fallback: 'assets/img/protocolo-facial.jpg',
      steps: [
        'Higienização botânica e esfoliação enzimática suave',
        'Emoliência térmica com vapor de ozônio e extração cuidadosa',
        'Alta frequência + LED calmante anti-inflamatório',
        'Máscara de safira calmante + sérum hialurônico e FPS'
      ],
      care: 'Evitar maquiagem pesada e sol direto nas primeiras 24h; manter protetor solar FPS 50+.'
    },
    {
      id: 'revitalizacao-glow',
      cat: 'facial',
      catLabel: 'Estética Facial',
      pillLabel: 'Facial',
      title: 'Revitalização Glow & Vitamina C',
      short: 'Luminosidade imediata, uniformização do tom e toque aveludado em 60 minutos.',
      desc: 'Ideal para peles cansadas, opacas ou antes de eventos especiais. Combina peeling de diamante ultraleve, infusão de vitamina C estabilizada e drenagem facial com gua sha.',
      price: 240,
      duration: 60,
      freq: 'Quinzenal ou pré-evento',
      ideal: 'Pele opaca ou desidratada',
      img: 'assets/img/hero-capa.webp',
      fallback: 'assets/img/hero-capa.jpg',
      steps: [
        'Preparação da barreira cutânea com bruma termal',
        'Microesfoliação iluminadora sem descamação visível',
        'Infusão de Vitamina C pura + ácido ferúlico',
        'Massagem escultora com gua sha de quartzo rosa'
      ],
      care: 'Pele pronta para eventos no mesmo dia. Reforçar hidratação e filtro solar.'
    },
    {
      id: 'microagulhamento-colageno',
      cat: 'facial',
      catLabel: 'Estética Facial',
      pillLabel: 'Facial',
      title: 'Indução de Colágeno & Poros',
      short: 'Estímulo dérmico controlado para poros dilatados, textura irregular e linhas finas.',
      desc: 'Técnica precisa com drug delivery estéril de fatores de crescimento e silício orgânico, devolvendo firmeza progressiva com anestésico tópico para máximo conforto.',
      price: 360,
      duration: 70,
      freq: 'Mensal (3 sessões)',
      ideal: 'Poros, textura e firmeza',
      img: 'assets/img/protocolo-led.webp',
      fallback: 'assets/img/protocolo-led.jpg',
      steps: [
        'Avaliação da espessura cutânea e anestésico tópico',
        'Microcanais controlados com cartucho individual lacrado',
        'Drug delivery de peptídeos bioidênticos e ácido hialurônico',
        'LED regenerador para acelerar a recuperação'
      ],
      care: 'Não lavar o rosto por 6 horas; evitar piscina, sauna e ácidos por 5 dias.'
    },

    // MASSAGENS (3)
    {
      id: 'drenagem-autoral',
      cat: 'massagem',
      catLabel: 'Massagens & Spa',
      pillLabel: 'Massagens',
      title: 'Drenagem Linfática Autoral',
      short: 'Redução imediata de inchaço, sensação de leveza e contorno corporal suave.',
      desc: 'Manobras rítmicas, precisas e indolores que estimulam o sistema linfático, aliviam retenção hídrica nas pernas e abdômen e promovem relaxamento profundo.',
      price: 180,
      duration: 60,
      freq: '1 a 2x por semana',
      ideal: 'Retenção e pernas cansadas',
      img: 'assets/img/protocolo-massagem.webp',
      fallback: 'assets/img/protocolo-massagem.jpg',
      steps: [
        'Respiração guiada com óleo essencial de lavanda',
        'Abertura dos principais gânglios linfáticos',
        'Manobras rítmicas de drenagem corporal completa',
        'Finalização com creme drenante refrescante'
      ],
      care: 'Ingerir bastante água ao longo do dia para potencializar a eliminação de líquidos.'
    },
    {
      id: 'ritual-pedras-quentes',
      cat: 'massagem',
      catLabel: 'Massagens & Spa',
      pillLabel: 'Massagens',
      title: 'Massagem Relaxante Pedras Quentes',
      short: 'Calor terapêutico de basalto e óleos mornos para dissolver tensões musculares.',
      desc: 'Experiência sensorial em maca aquecida com pedras de basalto aquecidas e blend botânico de sândalo, ideal para aliviar estresse, insônia e rigidez nos ombros.',
      price: 220,
      duration: 75,
      freq: 'Quinzenal ou sempre que precisar',
      ideal: 'Estresse e tensão muscular',
      img: 'assets/img/protocolo-pedras.webp',
      fallback: 'assets/img/protocolo-pedras.jpg',
      steps: [
        'Escalda-pés aromático com sais minerais',
        'Deslizamento com óleo morno de sândalo e camomila',
        'Terapia térmica com pedras vulcânicas na coluna e ombros',
        'Massagem craniofacial relaxante de encerramento'
      ],
      care: 'Evitar banho muito frio logo após a sessão para preservar o relaxamento muscular.'
    },
    {
      id: 'modeladora-escultora',
      cat: 'massagem',
      catLabel: 'Massagens & Spa',
      pillLabel: 'Massagens',
      title: 'Massagem Modeladora Escultora',
      short: 'Ativação circulatória e definição de silhueta sem hematomas.',
      desc: 'Técnica vigorosa e inteligente focada em cintura, flancos e coxas, associada a ativos termoativos suaves para melhorar o aspecto da celulite e firmeza.',
      price: 195,
      duration: 60,
      freq: '2x por semana',
      ideal: 'Contorno e circulação',
      img: 'assets/img/ambiente-spa.webp',
      fallback: 'assets/img/ambiente-spa.jpg',
      steps: [
        'Esfoliação corporal suave para permeação de ativos',
        'Aplicação de creme firmador com cafeína vetorizada',
        'Manobras escultoras direcionadas por região',
        'Drenagem finalizadora para conforto imediato'
      ],
      care: 'Manter hidratação e rotina ativa potencializa a definição nas semanas seguintes.'
    },

    // CÍLIOS & SOBRANCELHAS (3)
    {
      id: 'lash-lifting',
      cat: 'cilios',
      catLabel: 'Cílios & Sobrancelhas',
      pillLabel: 'Cílios',
      title: 'Lash Lifting & Nutrição',
      short: 'Curvatura natural dos seus próprios cílios com coloração e queratina.',
      desc: 'Realça o olhar sem necessidade de extensões ou manutenção quinzenal. Curva, alinha, tinge e nutre os fios naturais com efeito elegante que dura até 6 semanas.',
      price: 170,
      duration: 60,
      freq: 'A cada 45–60 dias',
      ideal: 'Olhar marcante e natural',
      img: 'assets/img/protocolo-cilios.webp',
      fallback: 'assets/img/protocolo-cilios.jpg',
      steps: [
        'Higienização delicada da região dos olhos',
        'Mapeamento do molde ideal para o formato do olho',
        'Curvatura segura + tintura preta suave',
        'Infusão de queratina e vitamina E nos fios'
      ],
      care: 'Não molhar os cílios nem usar vapor ou rímel à prova d’água nas primeiras 24h.'
    },
    {
      id: 'brow-lamination',
      cat: 'cilios',
      catLabel: 'Cílios & Sobrancelhas',
      pillLabel: 'Sobrancelhas',
      title: 'Brow Lamination & Visagismo',
      short: 'Alinhamento moderno que traz volume natural e moldura harmônica ao rosto.',
      desc: 'Reposiciona os fios da sobrancelha para preencher falhas leves e criar um desenho polido, leve e personalizado ao seu formato facial.',
      price: 165,
      duration: 50,
      freq: 'A cada 45 dias',
      ideal: 'Sobrancelhas desalinhadas ou finas',
      img: 'assets/img/protocolo-brow.webp',
      fallback: 'assets/img/protocolo-brow.jpg',
      steps: [
        'Mapeamento visagista respeitando a arquitetura natural',
        'Alinhamento com loção suave enriquecida',
        'Design limpo com pinça de precisão',
        'Hidratação profunda com sérum reconstrutor'
      ],
      care: 'Evitar água quente e esfoliantes na região nas primeiras 24 horas.'
    },
    {
      id: 'design-estrategico',
      cat: 'cilios',
      catLabel: 'Cílios & Sobrancelhas',
      pillLabel: 'Olhar',
      title: 'Design Estratégico + Henna Soft',
      short: 'Acabamento sombreado natural que valoriza o olhar sem pesar.',
      desc: 'Design personalizado com mapeamento milimétrico e opção de henna degradê suave para corrigir pequenas assimetrias com naturalidade absoluta.',
      price: 85,
      duration: 40,
      freq: 'A cada 20–25 dias',
      ideal: 'Manutenção elegante do olhar',
      img: 'assets/img/hero-estetica.webp',
      fallback: 'assets/img/hero-estetica.jpg',
      steps: [
        'Limpeza e análise de simetria facial',
        'Design preciso na pinça e linha egípcia',
        'Aplicação de henna degradê sob medida (opcional)',
        'Finalização com gel calmante de aloe vera'
      ],
      care: 'Evitar demaquilantes bifásicos diretamente sobre a sobrancelha para maior durabilidade.'
    },

    // DEPILAÇÃO (3)
    {
      id: 'laser-axilas-virilha',
      cat: 'depilacao',
      catLabel: 'Depilação a Laser',
      pillLabel: 'Laser',
      title: 'Laser LED · Axilas + Virilha',
      short: 'Ponteira ultra-resfriada para conforto superior e pele lisa e uniforme.',
      desc: 'Tecnologia de laser LED com resfriamento contínuo que protege a epiderme, reduz foliculite e clareia gradualmente o aspecto sombreado da região.',
      price: 210,
      duration: 35,
      freq: 'A cada 30–40 dias',
      ideal: 'Todos os fototipos',
      img: 'assets/img/protocolo-depilacao.webp',
      fallback: 'assets/img/protocolo-depilacao.jpg',
      steps: [
        'Avaliação do fototipo e regulagem personalizada',
        'Aplicação de gel condutor refrigerado',
        'Disparos rápidos com ponteira fria confortável',
        'Loção calmante pós-laser com pantenol'
      ],
      care: 'Usar roupas leves no dia, evitar sol direto por 7 dias e manter a pele hidratada.'
    },
    {
      id: 'laser-pernas-completas',
      cat: 'depilacao',
      catLabel: 'Depilação a Laser',
      pillLabel: 'Laser',
      title: 'Laser LED · Pernas Completas',
      short: 'Sessão ágil em varredura contínua para liberdade duradoura.',
      desc: 'Cobertura uniforme da coxa ao tornozelo com tecnologia segura para peles brasileiras, eliminando pelos encravados e irritações de lâmina.',
      price: 290,
      duration: 45,
      freq: 'A cada 35–45 dias',
      ideal: 'Pele macia sem foliculite',
      img: 'assets/img/protocolo-laser-pernas.webp',
      fallback: 'assets/img/protocolo-laser-pernas.jpg',
      steps: [
        'Mapeamento das áreas e demarcação segura',
        'Gel refrigerado de proteção térmica',
        'Aplicação em modo deslizante de alta velocidade',
        'Hidratação calmante de encerramento'
      ],
      care: 'Raspar com lâmina 24h antes da sessão; não usar cera ou pinça entre sessões.'
    },
    {
      id: 'laser-rosto-buco',
      cat: 'depilacao',
      catLabel: 'Depilação a Laser',
      pillLabel: 'Laser',
      title: 'Laser LED · Buço & Contorno Facial',
      short: 'Precisão delicada para pelos faciais sem manchas ou agressão.',
      desc: 'Protocolo delicado desenvolvido para a pele fina do rosto, com energia calibrada para conforto e prevenção de manchas pós-inflamatórias.',
      price: 110,
      duration: 20,
      freq: 'A cada 30 dias',
      ideal: 'Buço, queixo e costeletas',
      img: 'assets/img/ritual-skincare.webp',
      fallback: 'assets/img/ritual-skincare.jpg',
      steps: [
        'Higienização e proteção ocular certificada',
        'Ajuste fino de energia para pele facial',
        'Aplicação rápida e confortável com resfriamento',
        'Finalização com creme calmante + FPS 50'
      ],
      care: 'Protetor solar diário obrigatório e evitar ácidos clareadores por 3 dias.'
    }
  ];

  const STUDIO_GALLERY = [
    { img: 'assets/img/ambiente-spa.webp', fallback: 'assets/img/ambiente-spa.jpg', caption: 'Sala privativa com iluminação acolhedora e aromaterapia' },
    { img: 'assets/img/protocolo-pedras.webp', fallback: 'assets/img/protocolo-pedras.jpg', caption: 'Terapia térmica com pedras vulcânicas em maca aquecida' },
    { img: 'assets/img/protocolo-led.webp', fallback: 'assets/img/protocolo-led.jpg', caption: 'Fototerapia LED regeneradora para viço e colágeno' },
    { img: 'assets/img/protocolo-brow.webp', fallback: 'assets/img/protocolo-brow.jpg', caption: 'Brow lamination e visagismo personalizado do olhar' },
    { img: 'assets/img/protocolo-laser-pernas.webp', fallback: 'assets/img/protocolo-laser-pernas.jpg', caption: 'Laser LED com ponteira resfriada para máximo conforto' },
    { img: 'assets/img/ritual-skincare.webp', fallback: 'assets/img/ritual-skincare.jpg', caption: 'Curadoria de séruns botânicos e quartzo rosa' }
  ];

  const state = {
    activeCat: 'facial',
    ritualIds: new Set(),
    currentModalProcId: null,
    lightboxIndex: 0
  };

  const formatBRL = (val) => `R$ ${val.toLocaleString('pt-BR')}`;

  /* ========================================================================
     1. FLOATING MORPHING HEADER + EDITORIAL MENU
     ======================================================================== */
  const header = document.getElementById('site-header');
  const menuOverlay = document.getElementById('editorial-menu');
  const menuOpenBtn = document.getElementById('menu-open-btn');
  const menuCloseBtn = document.getElementById('menu-close-btn');

  const onScrollHeader = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 48);
  };
  window.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  const toggleMenu = (open) => {
    if (!menuOverlay) return;
    menuOverlay.classList.toggle('is-open', open);
    menuOverlay.setAttribute('aria-hidden', String(!open));
    menuOpenBtn?.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('modal-open', open);
  };

  menuOpenBtn?.addEventListener('click', () => toggleMenu(true));
  menuCloseBtn?.addEventListener('click', () => toggleMenu(false));
  menuOverlay?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => toggleMenu(false));
  });

  /* ========================================================================
     2. HERO STORY COVER AUTO-CYCLE + MANUAL TAP
     ======================================================================== */
  const heroSlides = Array.from(document.querySelectorAll('.hero-slide'));
  const storyBars = Array.from(document.querySelectorAll('.story-bar'));
  let heroIdx = 0;
  let heroTimer = null;

  const setHeroSlide = (index) => {
    heroIdx = (index + heroSlides.length) % heroSlides.length;
    heroSlides.forEach((s, i) => s.classList.toggle('is-active', i === heroIdx));
    storyBars.forEach((b, i) => {
      b.classList.remove('is-active');
      if (i === heroIdx) {
        void b.offsetWidth; // restart progress animation
        b.classList.add('is-active');
      }
    });
  };

  const startHeroCycle = () => {
    clearInterval(heroTimer);
    heroTimer = setInterval(() => setHeroSlide(heroIdx + 1), 6000);
  };

  storyBars.forEach((bar) => {
    bar.addEventListener('click', () => {
      setHeroSlide(Number(bar.dataset.story || 0));
      startHeroCycle();
    });
  });
  startHeroCycle();

  /* ========================================================================
     3. SMOOTH AUTO-GLIDING + FINGER/MOUSE DRAGGABLE INFINITE CAROUSEL FACTORY
     ======================================================================== */
  function createGlideCarousel({ viewport, track, speed = 0.45, direction = -1, onCardTap }) {
    if (!viewport || !track) return null;
    let offset = 0;
    let halfWidth = 0;
    let isPointerDown = false;
    let startX = 0;
    let startOffset = 0;
    let dragDistance = 0;
    let velocity = 0;
    let lastX = 0;
    let isHovered = false;
    let rafId = null;

    const measure = () => {
      halfWidth = track.scrollWidth / 2;
    };

    const wrapOffset = () => {
      if (halfWidth <= 0) return;
      while (offset <= -halfWidth) offset += halfWidth;
      while (offset > 0) offset -= halfWidth;
    };

    const tick = () => {
      if (!isPointerDown) {
        if (Math.abs(velocity) > 0.1) {
          offset += velocity;
          velocity *= 0.94;
        } else if (!isHovered) {
          offset += speed * direction;
        }
        wrapOffset();
        track.style.transform = `translate3d(${offset}px, 0, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    viewport.addEventListener('pointerdown', (e) => {
      isPointerDown = true;
      startX = e.clientX;
      lastX = e.clientX;
      startOffset = offset;
      dragDistance = 0;
      velocity = 0;
      viewport.classList.add('is-dragging');
      viewport.setPointerCapture?.(e.pointerId);
    });

    viewport.addEventListener('pointermove', (e) => {
      if (!isPointerDown) return;
      const dx = e.clientX - startX;
      dragDistance = Math.max(dragDistance, Math.abs(dx));
      velocity = (e.clientX - lastX) * 0.85;
      lastX = e.clientX;
      offset = startOffset + dx;
      wrapOffset();
      track.style.transform = `translate3d(${offset}px, 0, 0)`;
    });

    const endDrag = (e) => {
      if (!isPointerDown) return;
      isPointerDown = false;
      viewport.classList.remove('is-dragging');
      if (dragDistance < 8 && onCardTap) {
        const card = e.target.closest('[data-tap-id]');
        if (card) onCardTap(card.dataset.tapId);
      }
    };

    viewport.addEventListener('pointerup', endDrag);
    viewport.addEventListener('pointercancel', endDrag);
    viewport.addEventListener('mouseenter', () => { isHovered = true; });
    viewport.addEventListener('mouseleave', () => { isHovered = false; });

    window.addEventListener('resize', measure);
    measure();
    // Start slightly shifted if drifting right so it never shows empty left edge
    if (direction > 0 && halfWidth > 0) offset = -halfWidth / 2;
    rafId = requestAnimationFrame(tick);

    return {
      nudge(delta) {
        velocity = delta;
      },
      destroy() {
        cancelAnimationFrame(rafId);
      }
    };
  }

  // Populate Signature Showcase Carousel (doubled for seamless infinite loop)
  const vitrineTrack = document.getElementById('vitrine-track');
  const vitrineViewport = document.getElementById('vitrine-viewport');
  const featuredList = [
    PROCEDURES[0], PROCEDURES[3], PROCEDURES[4],
    PROCEDURES[6], PROCEDURES[7], PROCEDURES[2],
    PROCEDURES[10]
  ];

  const renderVitrineCard = (p) => `
    <article class="glide-card" data-tap-id="${p.id}" role="button" tabindex="0" aria-label="Ver detalhes de ${p.title}">
      <picture>
        <source srcset="${p.img}" type="image/webp" />
        <img src="${p.fallback}" alt="${p.title}" loading="lazy" />
      </picture>
      <div class="glide-card-overlay">
        <div class="glide-top-row">
          <span class="pill-champagne">${p.pillLabel || p.catLabel}</span>
          <span class="pill-dark">${p.duration} min · ${formatBRL(p.price)}</span>
        </div>
        <div class="glide-bottom">
          <h3>${p.title}</h3>
          <p>${p.short}</p>
          <span class="glide-cta">Abrir guia completo &rarr;</span>
        </div>
      </div>
    </article>
  `;

  if (vitrineTrack) {
    const html = featuredList.map(renderVitrineCard).join('');
    vitrineTrack.innerHTML = html + html;
  }

  const vitrineCarousel = createGlideCarousel({
    viewport: vitrineViewport,
    track: vitrineTrack,
    speed: 0.42,
    direction: -1,
    onCardTap: (id) => openProcedureModal(id)
  });

  document.getElementById('vitrine-prev')?.addEventListener('click', () => vitrineCarousel?.nudge(18));
  document.getElementById('vitrine-next')?.addEventListener('click', () => vitrineCarousel?.nudge(-18));

  // Populate Studio Filmstrip Carousel (drifts gently in opposite direction!)
  const filmstripTrack = document.getElementById('filmstrip-track');
  const filmstripViewport = document.getElementById('filmstrip-viewport');

  if (filmstripTrack) {
    const filmHtml = STUDIO_GALLERY.map((item, idx) => `
      <figure class="film-card" data-tap-id="${idx}" role="button" tabindex="0" aria-label="Ampliar foto: ${item.caption}">
        <picture>
          <source srcset="${item.img}" type="image/webp" />
          <img src="${item.fallback}" alt="${item.caption}" loading="lazy" />
        </picture>
        <figcaption class="film-caption">${item.caption}</figcaption>
      </figure>
    `).join('');
    filmstripTrack.innerHTML = filmHtml + filmHtml;
  }

  createGlideCarousel({
    viewport: filmstripViewport,
    track: filmstripTrack,
    speed: 0.34,
    direction: 1,
    onCardTap: (idxStr) => openLightbox(Number(idxStr))
  });

  /* ========================================================================
     4. FILTERABLE 12-PROTOCOL CATALOG
     ======================================================================== */
  const catalogGrid = document.getElementById('catalog-grid');
  const filterPills = Array.from(document.querySelectorAll('.filter-pill'));

  function renderCatalog() {
    if (!catalogGrid) return;
    const list = PROCEDURES.filter((p) => p.cat === state.activeCat);
    catalogGrid.innerHTML = list.map((p) => {
      const added = state.ritualIds.has(p.id);
      return `
        <article class="proc-card">
          <div class="proc-card-media">
            <picture>
              <source srcset="${p.img}" type="image/webp" />
              <img src="${p.fallback}" alt="${p.title}" loading="lazy" />
            </picture>
            <span class="proc-price-tag">${p.duration} min · ${formatBRL(p.price)}</span>
          </div>
          <div class="proc-card-body">
            <span class="proc-meta-line">${p.catLabel}</span>
            <h3>${p.title}</h3>
            <p>${p.short}</p>
            <div class="proc-card-actions">
              <button type="button" class="btn-card-detail" data-open-proc="${p.id}">Ver detalhes</button>
              <button type="button" class="btn-card-add ${added ? 'is-added' : ''}" data-toggle-ritual="${p.id}">
                ${added ? '✓ No Ritual' : '+ Ritual'}
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  const selectCategory = (cat) => {
    state.activeCat = cat;
    filterPills.forEach((btn) => {
      const active = btn.dataset.cat === cat;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    renderCatalog();
  };

  filterPills.forEach((btn) => {
    btn.addEventListener('click', () => selectCategory(btn.dataset.cat));
  });

  document.querySelectorAll('[data-jump-cat]').forEach((el) => {
    el.addEventListener('click', () => {
      const cat = el.dataset.jumpCat;
      if (cat) selectCategory(cat);
    });
  });

  catalogGrid?.addEventListener('click', (e) => {
    const openBtn = e.target.closest('[data-open-proc]');
    if (openBtn) {
      openProcedureModal(openBtn.dataset.openProc);
      return;
    }
    const addBtn = e.target.closest('[data-toggle-ritual]');
    if (addBtn) {
      toggleRitualItem(addBtn.dataset.toggleRitual);
    }
  });

  /* ========================================================================
     5. MODALS HELPERS & PROCEDURE BOTTOM-SHEET MODAL
     ======================================================================== */
  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('is-open');
    el.setAttribute('aria-hidden', 'true');
    const anyOpen = document.querySelector('.modal-backdrop.is-open, .editorial-menu.is-open');
    if (!anyOpen) document.body.classList.remove('modal-open');
  }

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      toggleMenu(false);
      ['procedure-modal', 'ritual-modal', 'lightbox-modal', 'legal-modal'].forEach(closeModal);
    }
    if (document.getElementById('lightbox-modal')?.classList.contains('is-open')) {
      if (e.key === 'ArrowRight') showLightboxSlide(state.lightboxIndex + 1);
      if (e.key === 'ArrowLeft') showLightboxSlide(state.lightboxIndex - 1);
    }
  });

  const procToggleRitualBtn = document.getElementById('proc-modal-toggle-ritual');

  function openProcedureModal(id) {
    const proc = PROCEDURES.find((p) => p.id === id);
    if (!proc) return;
    state.currentModalProcId = id;

    document.getElementById('proc-modal-img').src = proc.fallback;
    document.getElementById('proc-modal-img').alt = proc.title;
    document.getElementById('proc-modal-cat').textContent = proc.catLabel;
    document.getElementById('proc-modal-price').textContent = formatBRL(proc.price);
    document.getElementById('proc-modal-title').textContent = proc.title;
    document.getElementById('proc-modal-desc').textContent = proc.desc;
    document.getElementById('proc-modal-duration').textContent = `${proc.duration} min`;
    document.getElementById('proc-modal-freq').textContent = proc.freq;
    document.getElementById('proc-modal-ideal').textContent = proc.ideal;
    document.getElementById('proc-modal-care').textContent = proc.care;

    document.getElementById('proc-modal-steps').innerHTML = proc.steps.map((step, i) => `
      <div class="step-mini-card">
        <span>0${i + 1}</span>
        <p>${step}</p>
      </div>
    `).join('');

    const waText = encodeURIComponent(`Olá! Gostaria de agendar o protocolo *${proc.title}* (${proc.duration} min · ${formatBRL(proc.price)}) no Ateliê Sândalo.`);
    document.getElementById('proc-modal-wa').href = `https://wa.me/${WA_NUMBER}?text=${waText}`;

    syncModalRitualButton();
    openModal('procedure-modal');
  }

  function syncModalRitualButton() {
    if (!procToggleRitualBtn || !state.currentModalProcId) return;
    const added = state.ritualIds.has(state.currentModalProcId);
    procToggleRitualBtn.textContent = added ? '✓ Adicionado ao Meu Ritual (remover)' : '+ Adicionar ao Meu Ritual';
  }

  procToggleRitualBtn?.addEventListener('click', () => {
    if (state.currentModalProcId) {
      toggleRitualItem(state.currentModalProcId);
      syncModalRitualButton();
    }
  });

  /* ========================================================================
     6. MEU RITUAL CONCIERGE DRAWER
     ======================================================================== */
  function toggleRitualItem(id) {
    if (state.ritualIds.has(id)) {
      state.ritualIds.delete(id);
    } else {
      state.ritualIds.add(id);
    }
    syncRitualUI();
    renderCatalog();
  }

  function syncRitualUI() {
    const items = Array.from(state.ritualIds)
      .map((id) => PROCEDURES.find((p) => p.id === id))
      .filter(Boolean);

    const count = items.length;
    const totalMin = items.reduce((sum, p) => sum + p.duration, 0);
    const totalPrice = items.reduce((sum, p) => sum + p.price, 0);

    const headerRitualBtn = document.getElementById('header-ritual-btn');
    if (headerRitualBtn) {
      headerRitualBtn.hidden = count === 0;
      document.getElementById('header-ritual-count').textContent = String(count);
    }
    const bannerLabel = document.getElementById('banner-ritual-label');
    if (bannerLabel) {
      bannerLabel.textContent = count > 0 ? `Abrir Meu Ritual (${count})` : 'Abrir Meu Ritual (0)';
    }

    const dock = document.getElementById('floating-ritual-dock');
    if (dock) {
      dock.hidden = count === 0;
      document.getElementById('dock-count').textContent = String(count);
      document.getElementById('dock-summary').textContent = `${totalMin} min · ${formatBRL(totalPrice)}`;
    }

    const listEl = document.getElementById('ritual-items-list');
    const totalsEl = document.getElementById('ritual-totals');
    const previewBox = document.getElementById('ritual-preview-box');
    const copyBtn = document.getElementById('ritual-copy-btn');
    const sendBtn = document.getElementById('ritual-send-wa');

    if (count === 0) {
      listEl.innerHTML = `<p class="ritual-empty">Seu ritual ainda está vazio. Toque em <strong>+ Ritual</strong> em qualquer protocolo para combinar tratamentos e ver a estimativa completa.</p>`;
      totalsEl.hidden = true;
      previewBox.hidden = true;
      copyBtn.hidden = true;
      sendBtn.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Olá! Gostaria de ajuda para montar um ritual personalizado no Ateliê Sândalo.')}`;
      return;
    }

    listEl.innerHTML = items.map((p) => `
      <div class="ritual-row">
        <div>
          <strong>${p.title}</strong>
          <small>${p.duration} min · ${formatBRL(p.price)}</small>
        </div>
        <button type="button" class="ritual-remove-btn" data-remove-ritual="${p.id}" aria-label="Remover ${p.title}">&times;</button>
      </div>
    `).join('');

    totalsEl.hidden = false;
    previewBox.hidden = false;
    copyBtn.hidden = false;

    document.getElementById('ritual-total-time').textContent = `${totalMin} min`;
    document.getElementById('ritual-total-price').textContent = formatBRL(totalPrice);

    const names = items.map((p) => `• ${p.title} (${formatBRL(p.price)})`).join('\n');
    const message = `Olá! Montei meu ritual no site do Ateliê Sândalo:\n${names}\nEstimativa: ${totalMin} min · ${formatBRL(totalPrice)}. Quais horários vocês têm disponíveis?`;
    document.getElementById('ritual-msg-preview').value = message;
    sendBtn.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  document.getElementById('ritual-items-list')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-remove-ritual]');
    if (btn) toggleRitualItem(btn.dataset.removeRitual);
  });

  ['header-ritual-btn', 'open-ritual-banner-btn', 'floating-ritual-dock'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', () => openModal('ritual-modal'));
  });

  document.getElementById('ritual-copy-btn')?.addEventListener('click', async () => {
    const text = document.getElementById('ritual-msg-preview')?.value;
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      const btn = document.getElementById('ritual-copy-btn');
      btn.textContent = '✓ Mensagem copiada';
      setTimeout(() => { btn.textContent = 'Copiar texto'; }, 2000);
    } catch (_) {}
  });

  /* ========================================================================
     7. INTERACTIVE BEFORE & AFTER SLIDER
     ======================================================================== */
  const baStage = document.getElementById('ba-stage');
  const baClip = document.getElementById('ba-before-clip');
  const baDivider = document.getElementById('ba-divider');

  if (baStage && baClip && baDivider) {
    let draggingBA = false;
    const updateBA = (clientX) => {
      const rect = baStage.getBoundingClientRect();
      const pct = Math.min(94, Math.max(6, ((clientX - rect.left) / rect.width) * 100));
      baClip.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
      baDivider.style.left = `${pct}%`;
      baStage.setAttribute('aria-valuenow', String(Math.round(pct)));
    };

    baStage.addEventListener('pointerdown', (e) => {
      draggingBA = true;
      baStage.setPointerCapture?.(e.pointerId);
      updateBA(e.clientX);
    });
    baStage.addEventListener('pointermove', (e) => {
      if (draggingBA) updateBA(e.clientX);
    });
    const stopBA = () => { draggingBA = false; };
    baStage.addEventListener('pointerup', stopBA);
    baStage.addEventListener('pointercancel', stopBA);
  }

  /* ========================================================================
     8. FULL-SCREEN SWIPEABLE LIGHTBOX & LEGAL MODAL
     ======================================================================== */
  function showLightboxSlide(idx) {
    state.lightboxIndex = (idx + STUDIO_GALLERY.length) % STUDIO_GALLERY.length;
    const item = STUDIO_GALLERY[state.lightboxIndex];
    document.getElementById('lightbox-img').src = item.fallback;
    document.getElementById('lightbox-img').alt = item.caption;
    document.getElementById('lightbox-caption').textContent = item.caption;
    document.getElementById('lightbox-counter').textContent = `${state.lightboxIndex + 1} / ${STUDIO_GALLERY.length}`;
  }

  function openLightbox(idx) {
    showLightboxSlide(idx);
    openModal('lightbox-modal');
  }

  document.getElementById('lb-prev')?.addEventListener('click', () => showLightboxSlide(state.lightboxIndex - 1));
  document.getElementById('lb-next')?.addEventListener('click', () => showLightboxSlide(state.lightboxIndex + 1));

  // Touch swipe inside Lightbox
  const lbStage = document.getElementById('lightbox-stage');
  let lbStartX = 0;
  lbStage?.addEventListener('touchstart', (e) => { lbStartX = e.touches[0].clientX; }, { passive: true });
  lbStage?.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - lbStartX;
    if (Math.abs(dx) > 45) showLightboxSlide(state.lightboxIndex + (dx < 0 ? 1 : -1));
  }, { passive: true });

  document.getElementById('open-legal-btn')?.addEventListener('click', () => openModal('legal-modal'));

  /* ========================================================================
     9. CHOREOGRAPHED SCROLL REVEALS + SCROLL-DRIVEN GOLD TIMELINE
     ======================================================================== */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  const timelineEl = document.getElementById('journey-timeline');
  const timelineProg = document.getElementById('timeline-progress');
  const updateTimeline = () => {
    if (!timelineEl || !timelineProg) return;
    const rect = timelineEl.getBoundingClientRect();
    const vh = window.innerHeight;
    const pct = Math.min(1, Math.max(0.12, (vh * 0.72 - rect.top) / Math.max(rect.height, 1)));
    timelineProg.style.transform = `scaleY(${pct})`;
  };
  window.addEventListener('scroll', updateTimeline, { passive: true });
  updateTimeline();

  // Initial render
  renderCatalog();
  syncRitualUI();
})();
