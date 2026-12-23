const WHATSAPP_NUMBER = '5599984731371';
const ADDRESS_TEXT = 'Ateliê Sândalo — Av. Bernardo Sayão, 1180, Sala 04, Centro, Imperatriz - MA, CEP 65900-490';

const UNIVERSES = {
  facial: {
    tag: 'Facial & Pele',
    title: 'Pele luminosa, calma e tratada na medida exata',
    desc: 'Avaliação individual da barreira cutânea antes de cada sessão, com dermocosméticos suaves e extração delicada.',
    imgWebp: 'assets/img/protocolo-facial.webp',
    imgJpg: 'assets/img/protocolo-facial.jpg',
    alt: 'Protocolo facial botânico no Ateliê Sândalo',
    items: [
      {
        id: 'limpeza',
        name: 'Limpeza de Pele Botânica',
        price: 180,
        priceLabel: 'R$ 180',
        mins: 75,
        freq: 'A cada 30 a 45 dias',
        short: 'Desobstrução suave de poros, vapor de ozônio, alta frequência e máscara calmante de camomila.',
        steps: [
          'Higienização dupla e esfoliação enzimática sem abrasão',
          'Emoliência térmica com vapor de ozônio para extração confortável',
          'Alta frequência bactericida e drenagem facial descongestiva',
          'Máscara calmante botânica e finalização com FPS + sérum',
        ],
        aftercare: 'Evite exposição solar direta nas primeiras 24h e mantenha protetor solar reaplicado.',
      },
      {
        id: 'hidragloss',
        name: 'Revitalização & Hidragloss',
        price: 210,
        priceLabel: 'R$ 210',
        mins: 50,
        freq: 'A cada 21 dias ou pré-evento',
        short: 'Reposição intensa de água e viço imediato com ácido hialurônico, niacinamida e LED regenerador.',
        steps: [
          'Preparo antioxidante com vitamina C estabilizada',
          'Infusão de sérum hialurônico com massagem lift facial',
          'Fotobiomodulação em LED âmbar para luminosidade imediata',
          'Finalização efeito pele hidratada e viçosa',
        ],
        aftercare: 'Sem tempo de recuperação — você já sai pronta para compromissos e maquiagem leve.',
      },
      {
        id: 'peeling',
        name: 'Peeling de Diamante + LED',
        price: 195,
        priceLabel: 'R$ 195',
        mins: 60,
        freq: 'Pacotes de 3 a 4 sessões',
        short: 'Microesfoliação controlada que uniformiza manchas leves, suaviza textura e estimula renovação.',
        steps: [
          'Avaliação do fototipo e sensibilidade da pele',
          'Microdermoabrasão com ponteira de diamante esterilizada',
          'Máscara calmante de peptídeos e pantenol',
          'Sessão de LED calmante e blindagem solar',
        ],
        aftercare: 'Suspenda ácidos em casa por 3 dias e capriche na hidratação facial.',
      },
    ],
  },
  massagem: {
    tag: 'Massagens & Corpo',
    title: 'Alívio real de tensões e sensação imediata de leveza',
    desc: 'Cabine silenciosa, maca aquecida e óleos essenciais mornos para desacelerar corpo e mente.',
    imgWebp: 'assets/img/protocolo-massagem.webp',
    imgJpg: 'assets/img/protocolo-massagem.jpg',
    alt: 'Massagem relaxante e drenagem linfática no Ateliê Sândalo',
    items: [
      {
        id: 'drenagem',
        name: 'Drenagem Linfática Manual',
        price: 150,
        priceLabel: 'R$ 150',
        mins: 60,
        freq: '1x a 2x por semana',
        short: 'Manobras rítmicas e suaves que reduzem retenção de líquidos, inchaço em pernas e cansaço corporal.',
        steps: [
          'Abertura suave dos gânglios linfáticos com respiração guiada',
          'Manobras lentas e precisas em membros inferiores, abdômen e braços',
          'Uso de creme neutro botânico com toque seco',
          'Orientações de hidratação pós-sessão',
        ],
        aftercare: 'Aumente a ingestão de água nas 24h seguintes para potencializar o desinchaço.',
      },
      {
        id: 'relaxante',
        name: 'Massagem Relaxante Sândalo',
        price: 165,
        priceLabel: 'R$ 165',
        mins: 60,
        freq: 'Quinzenal ou sempre que precisar',
        short: 'Aromaterapia morna de sândalo e lavanda com foco em cervical, ombros, lombar e couro cabeludo.',
        steps: [
          'Escolha da essência aromática e ajuste de temperatura da maca',
          'Liberação miofascial suave em trapézio, pescoço e costas',
          'Alongamentos passivos e compressas mornas nos pés',
          'Chá calmante servido ao encerrar a sessão',
        ],
        aftercare: 'Reserve alguns minutos tranquilos após a sessão para prolongar o relaxamento.',
      },
      {
        id: 'pedras',
        name: 'Pedras Quentes & Modeladora',
        price: 190,
        priceLabel: 'R$ 190',
        mins: 75,
        freq: 'Semanal ou quinzenal',
        short: 'Calor terapêutico de pedras vulcânicas combinado a manobras firmes para contorno e alívio muscular.',
        steps: [
          'Aquecimento muscular com pedras vulcânicas lisas em temperatura segura',
          'Manobras modeladoras localizadas com ativos termoativos suaves',
          'Descompressão lombar e cervical profunda',
          'Finalização hidratante com óleo vegetal morno',
        ],
        aftercare: 'Evite banho muito frio logo após a sessão para preservar o conforto térmico.',
      },
    ],
  },
  cilios: {
    tag: 'Cílios & Sobrancelhas',
    title: 'Visagismo do olhar com leveza e naturalidade',
    desc: 'Cada curvatura e espessura é mapeada para harmonizar com o formato dos seus olhos sem sobrecarregar os fios.',
    imgWebp: 'assets/img/protocolo-cilios.webp',
    imgJpg: 'assets/img/protocolo-cilios.jpg',
    alt: 'Lash lifting e design de sobrancelhas no Ateliê Sândalo',
    items: [
      {
        id: 'lash',
        name: 'Lash Lifting + Nutrição',
        price: 145,
        priceLabel: 'R$ 145',
        mins: 50,
        freq: 'A cada 5 a 7 semanas',
        short: 'Curvatura, alinhamento e tintura suave dos seus próprios cílios, com tratamento de queratina.',
        steps: [
          'Higienização ocular e escolha do molde de curvatura ideal',
          'Levantamento gentil dos fios naturais desde a raiz',
          'Tintura suave para efeito máscara natural',
          'Nutrição final com sérum de queratina e vitaminas',
        ],
        aftercare: 'Evite molhar os olhos ou usar vapor quente nas primeiras 24 horas.',
      },
      {
        id: 'volume',
        name: 'Extensão Volume Brasileiro',
        price: 190,
        priceLabel: 'R$ 190',
        mins: 110,
        freq: 'Manutenção a cada 15–21 dias',
        short: 'Fios tecnológicos em formato Y que entregam preenchimento elegante, leveza e excelente retenção.',
        steps: [
          'Mapeamento visagista personalizado (gatinho, boneca ou natural)',
          'Isolamento fio a fio respeitando a saúde do cílio natural',
          'Aplicação com adesivo de baixa emissão e secagem precisa',
          'Escovinha higienizada de cortesia e guia de cuidados',
        ],
        aftercare: 'Higienize diariamente com shampoo neutro diluído e evite demaquilantes bifásicos.',
      },
      {
        id: 'brow',
        name: 'Design & Brow Lamination',
        price: 135,
        priceLabel: 'R$ 135',
        mins: 45,
        freq: 'A cada 4 a 6 semanas',
        short: 'Alinhamento dos fios das sobrancelhas com efeito encorpado, limpo e sob medida para o seu rosto.',
        steps: [
          'Marcação geométrica respeitando a simetria natural',
          'Alinhamento e nutrição dos fios com produto dermatológico',
          'Epiliação limpa na pinça ou linha egípcia',
          'Finalização calmante com gel de aloe vera',
        ],
        aftercare: 'Penteie os fios para cima pela manhã e evite esfoliantes na área por 48h.',
      },
    ],
  },
  depilacao: {
    tag: 'Depilação & Cuidados',
    title: 'Pele lisa com conforto térmico e protocolo calmante',
    desc: 'Tecnologia de resfriamento e cuidados pós-depilatórios que protegem até as peles mais sensíveis.',
    imgWebp: 'assets/img/protocolo-depilacao.webp',
    imgJpg: 'assets/img/protocolo-depilacao.jpg',
    alt: 'Depilação a laser confortável em cabine privativa no Ateliê Sândalo',
    items: [
      {
        id: 'laser',
        name: 'Depilação a Laser LED',
        price: 120,
        priceLabel: 'A partir de R$ 120',
        mins: 30,
        freq: 'Sessões a cada 30–45 dias',
        short: 'Ponteira ultra-resfriada segura para diversos fototipos, reduzindo foliculite e pelos encravados.',
        steps: [
          'Avaliação do fototipo e regulagem personalizada de energia',
          'Aplicação de gel condutor refrigerado',
          'Disparos rápidos com ponteira fria para máximo conforto',
          'Finalização com loção calmante de pantenol e aloe',
        ],
        aftercare: 'Use roupas leves no dia, evite sol direto por 7 dias e hidrate bem a região.',
      },
      {
        id: 'cera',
        name: 'Depilação com Cera Morna',
        price: 95,
        priceLabel: 'A partir de R$ 95',
        mins: 40,
        freq: 'A cada 20 a 30 dias',
        short: 'Cera hidrossolúvel em baixa temperatura, 100% descartável, ideal para peles delicadas.',
        steps: [
          'Assepsia suave pré-depilatória com loção refrescante',
          'Aplicação em camadas finas com temperatura controlada',
          'Remoção precisa reduzindo irritação e vermelhidão',
          'Óleo seco calmante de calêndula pós-procedimento',
        ],
        aftercare: 'Evite desodorantes com álcool e academia nas primeiras 12 horas.',
      },
      {
        id: 'clareamento',
        name: 'Clareamento Íntimo & Axilas',
        price: 160,
        priceLabel: 'R$ 160',
        mins: 45,
        freq: 'Quinzenal (3 a 5 sessões)',
        short: 'Protocolo gradual com ativos despigmentantes seguros para uniformizar o tom de áreas sensíveis.',
        steps: [
          'Limpeza suave e preparo enzimático da região',
          'Aplicação de blend clareador dermatológico não irritativo',
          'LED regenerador para acalmar e potencializar ativos',
          'Prescrição de cuidados simples de manutenção em casa',
        ],
        aftercare: 'Evite atrito excessivo e siga a hidratação diária recomendada pela esteticista.',
      },
    ],
  },
};

const ALL_ITEMS = Object.entries(UNIVERSES).flatMap(([uKey, u]) =>
  u.items.map((item) => ({ ...item, universeKey: uKey, universeTag: u.tag, imgWebp: u.imgWebp, imgJpg: u.imgJpg }))
);

const GALLERY_PHOTOS = [
  { webp: 'assets/img/ambiente-spa.webp', jpg: 'assets/img/ambiente-spa.jpg', title: 'Cabine Principal Sândalo', sub: 'Luz natural, linho cru e silêncio absoluto' },
  { webp: 'assets/img/protocolo-facial.webp', jpg: 'assets/img/protocolo-facial.jpg', title: 'Ritual Facial Botânico', sub: 'Dermocosmética de alta performance' },
  { webp: 'assets/img/protocolo-massagem.webp', jpg: 'assets/img/protocolo-massagem.jpg', title: 'Terapia Corporal & Aromas', sub: 'Óleos essenciais mornos e drenagem manual' },
  { webp: 'assets/img/protocolo-cilios.webp', jpg: 'assets/img/protocolo-cilios.jpg', title: 'Visagismo do Olhar', sub: 'Lash lifting, extensão e brow lamination' },
  { webp: 'assets/img/protocolo-depilacao.webp', jpg: 'assets/img/protocolo-depilacao.jpg', title: 'Depilação Confortável', sub: 'Laser LED resfriado e cuidado pós-sessão' },
];

const selectedRitual = new Set(['limpeza', 'relaxante']);
let activeUniverse = 'facial';
let activeLightboxIdx = 0;

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('is-shown');
  clearTimeout(window.__sandaloToast);
  window.__sandaloToast = setTimeout(() => el.classList.remove('is-shown'), 2600);
}

function copyText(text, feedback) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(feedback)).catch(() => fallbackCopy(text, feedback));
  } else {
    fallbackCopy(text, feedback);
  }
}
function fallbackCopy(text, feedback) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); showToast(feedback); } catch (e) {}
  document.body.removeChild(ta);
}

function formatMinutes(total) {
  if (total <= 0) return '0 min';
  const h = Math.floor(total / 60);
  const m = total % 60;
  if (h === 0) return `~${m} min`;
  if (m === 0) return `~${h}h`;
  return `~${h}h ${m}min`;
}

function renderUniverse(key) {
  activeUniverse = key;
  const data = UNIVERSES[key];
  if (!data) return;

  document.querySelectorAll('.protocol-tab').forEach((btn) => {
    const active = btn.dataset.universe === key;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  const mediaWrap = document.getElementById('protocol-showcase-media');
  const sourceEl = document.getElementById('protocol-source');
  const imgEl = document.getElementById('protocol-img');
  const badgeEl = document.getElementById('protocol-badge');
  const titleEl = document.getElementById('protocol-title');
  const descEl = document.getElementById('protocol-desc');
  const cardsEl = document.getElementById('protocol-cards');

  mediaWrap.classList.add('is-swapping');
  setTimeout(() => {
    sourceEl.srcset = data.imgWebp;
    imgEl.src = data.imgJpg;
    imgEl.alt = data.alt;
    badgeEl.textContent = data.tag;
    mediaWrap.classList.remove('is-swapping');
  }, 140);

  titleEl.textContent = data.title;
  descEl.textContent = data.desc;

  cardsEl.innerHTML = data.items.map((item) => {
    const added = selectedRitual.has(item.id);
    return `
      <article class="proc-card">
        <div class="proc-card-top">
          <h4>${item.name}</h4>
          <span class="proc-price-pill">${item.priceLabel}</span>
        </div>
        <p>${item.short}</p>
        <div class="proc-card-footer">
          <span class="proc-meta">${item.mins} min · ${item.freq}</span>
          <div class="proc-actions">
            <button type="button" class="proc-detail-btn" data-open-proc="${item.id}">Ver detalhes</button>
            <button type="button" class="proc-add-btn ${added ? 'is-added' : ''}" data-toggle-ritual="${item.id}">
              ${added ? 'No ritual ✓' : '+ Ritual'}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function openProcedureModal(id) {
  const item = ALL_ITEMS.find((p) => p.id === id);
  if (!item) return;

  document.getElementById('pm-source').srcset = item.imgWebp;
  document.getElementById('pm-img').src = item.imgJpg;
  document.getElementById('pm-img').alt = item.name;
  document.getElementById('pm-eyebrow').textContent = item.universeTag;
  document.getElementById('pm-title').textContent = item.name;
  document.getElementById('pm-price').textContent = item.priceLabel;
  document.getElementById('pm-duration').textContent = `${item.mins} minutos`;
  document.getElementById('pm-freq').textContent = item.freq;
  document.getElementById('pm-short').textContent = item.short;
  document.getElementById('pm-steps').innerHTML = item.steps.map((s) => `<li>${s}</li>`).join('');
  document.getElementById('pm-aftercare').textContent = `Cuidado pós-sessão: ${item.aftercare}`;

  const addBtn = document.getElementById('pm-add-btn');
  const syncAddLabel = () => {
    const isAdded = selectedRitual.has(item.id);
    addBtn.textContent = isAdded ? 'Já está no seu Ritual ✓' : '+ Adicionar ao meu Ritual';
  };
  syncAddLabel();
  addBtn.onclick = () => {
    if (selectedRitual.has(item.id)) {
      selectedRitual.delete(item.id);
      showToast(`${item.name} removido do ritual.`);
    } else {
      selectedRitual.add(item.id);
      showToast(`${item.name} adicionado ao seu ritual!`);
    }
    syncAddLabel();
    renderUniverse(activeUniverse);
    renderRitualChips();
    updateRitualSummary();
  };

  const waMsg = `Olá! Vi os detalhes de *${item.name}* (${item.priceLabel}) no site do Ateliê Sândalo e gostaria de consultar horários disponíveis.`;
  document.getElementById('pm-wa-btn').href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMsg)}`;

  const modal = document.getElementById('procedure-modal');
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeAllModals() {
  ['procedure-modal', 'lightbox-modal', 'legal-modal'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.classList.remove('is-open');
      el.setAttribute('aria-hidden', 'true');
    }
  });
  document.body.style.overflow = '';
}

function openLightbox(index) {
  activeLightboxIdx = (index + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
  const photo = GALLERY_PHOTOS[activeLightboxIdx];
  document.getElementById('lb-source').srcset = photo.webp;
  document.getElementById('lb-img').src = photo.jpg;
  document.getElementById('lb-img').alt = photo.title;
  document.getElementById('lb-title').textContent = photo.title;
  document.getElementById('lb-sub').textContent = `${photo.sub} · ${activeLightboxIdx + 1} de ${GALLERY_PHOTOS.length}`;

  const modal = document.getElementById('lightbox-modal');
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function renderRitualChips() {
  const wrap = document.getElementById('ritual-chips');
  if (!wrap) return;
  wrap.innerHTML = ALL_ITEMS.slice(0, 9).map((item) => {
    const active = selectedRitual.has(item.id);
    return `
      <button type="button" class="ritual-chip ${active ? 'is-selected' : ''}" data-ritual-id="${item.id}" aria-pressed="${active}">
        <span>${item.name}</span>
        <small>${item.mins}m</small>
      </button>
    `;
  }).join('');
}

function updateRitualSummary() {
  const chosen = ALL_ITEMS.filter((item) => selectedRitual.has(item.id));
  const totalMins = chosen.reduce((acc, i) => acc + i.mins, 0);
  const totalPrice = chosen.reduce((acc, i) => acc + i.price, 0);
  const shift = document.getElementById('ritual-shift').value;
  const name = document.getElementById('ritual-name').value.trim();

  document.getElementById('ritual-duration').textContent = chosen.length ? formatMinutes(totalMins) : 'Escolha 1+';
  document.getElementById('ritual-estimate').textContent = chosen.length ? `Estimativa: R$ ${totalPrice}` : 'Sob consulta';

  const greeting = name ? `Olá! Meu nome é ${name}.` : 'Olá!';
  const listText = chosen.length
    ? chosen.map((c) => `• ${c.name} (${c.mins} min)`).join('\n')
    : '• Gostaria de uma avaliação personalizada';

  const msg = `${greeting} Montei meu ritual no site do Ateliê Sândalo e gostaria de consultar horários:\n${listText}\n• Turno preferido: ${shift}`;

  document.getElementById('ritual-preview').textContent = msg;
  document.getElementById('ritual-wa-btn').href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  return msg;
}

document.addEventListener('DOMContentLoaded', () => {
  const preloader = document.getElementById('preloader');
  if (preloader) setTimeout(() => preloader.classList.add('is-done'), 460);

  const header = document.getElementById('site-header');
  const progress = document.getElementById('scroll-progress');
  const onScroll = () => {
    const y = window.scrollY || 0;
    header.classList.toggle('is-scrolled', y > 24);
    const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    progress.style.transform = `scaleX(${Math.min(1, y / maxS)})`;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal observer
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach((el) => obs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // Full-Screen Editorial Menu
  const fsMenu = document.getElementById('fullscreen-menu');
  const openMenuBtn = document.getElementById('mobile-menu-btn');
  const closeMenuBtn = document.getElementById('fs-close-btn');
  const setMenu = (open) => {
    fsMenu.classList.toggle('is-open', open);
    openMenuBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };
  openMenuBtn.addEventListener('click', () => setMenu(true));
  closeMenuBtn.addEventListener('click', () => setMenu(false));
  document.querySelectorAll('.fs-menu-link, .fs-menu-cta').forEach((el) => el.addEventListener('click', () => setMenu(false)));

  // Hero Quick-Intent Buttons
  document.querySelectorAll('[data-jump-universe]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.jumpUniverse;
      renderUniverse(target);
      document.getElementById('protocolos').scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Protocolos & Modal de Procedimento
  renderUniverse('facial');
  document.getElementById('protocol-tabs').addEventListener('click', (e) => {
    const btn = e.target.closest('.protocol-tab');
    if (btn) renderUniverse(btn.dataset.universe);
  });

  document.getElementById('protocol-cards').addEventListener('click', (e) => {
    const detailBtn = e.target.closest('[data-open-proc]');
    if (detailBtn) {
      openProcedureModal(detailBtn.dataset.openProc);
      return;
    }
    const toggleBtn = e.target.closest('[data-toggle-ritual]');
    if (toggleBtn) {
      const id = toggleBtn.dataset.toggleRitual;
      if (selectedRitual.has(id)) {
        selectedRitual.delete(id);
        showToast('Removido do seu ritual.');
      } else {
        selectedRitual.add(id);
        showToast('Adicionado ao seu ritual!');
      }
      renderUniverse(activeUniverse);
      renderRitualChips();
      updateRitualSummary();
    }
  });

  // Before/After Slider
  const baCard = document.getElementById('ba-card');
  const baRange = document.getElementById('ba-range');
  if (baCard && baRange) {
    const syncBa = () => baCard.style.setProperty('--ba-pos', `${baRange.value}%`);
    baRange.addEventListener('input', syncBa);
    baRange.addEventListener('change', syncBa);
    syncBa();
  }

  // Bento Gallery Lightbox
  document.querySelectorAll('[data-lightbox-idx]').forEach((card) => {
    card.addEventListener('click', () => openLightbox(Number(card.dataset.lightboxIdx)));
  });
  document.getElementById('lb-prev').addEventListener('click', () => openLightbox(activeLightboxIdx - 1));
  document.getElementById('lb-next').addEventListener('click', () => openLightbox(activeLightboxIdx + 1));

  // Configurador de Ritual
  renderRitualChips();
  updateRitualSummary();
  document.getElementById('ritual-chips').addEventListener('click', (e) => {
    const chip = e.target.closest('[data-ritual-id]');
    if (!chip) return;
    const id = chip.dataset.ritualId;
    if (selectedRitual.has(id)) selectedRitual.delete(id);
    else selectedRitual.add(id);
    renderRitualChips();
    renderUniverse(activeUniverse);
    updateRitualSummary();
  });
  document.getElementById('ritual-shift').addEventListener('change', updateRitualSummary);
  document.getElementById('ritual-name').addEventListener('input', updateRitualSummary);
  document.getElementById('ritual-copy-btn').addEventListener('click', () => {
    copyText(updateRitualSummary(), 'Mensagem do ritual copiada!');
  });

  // FAQ
  document.getElementById('faq-list').addEventListener('click', (e) => {
    const trigger = e.target.closest('.faq-trigger');
    if (!trigger) return;
    const item = trigger.closest('.faq-item');
    const wasOpen = item.classList.contains('is-open');
    document.querySelectorAll('.faq-item').forEach((el) => {
      el.classList.remove('is-open');
      el.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
    });
    if (!wasOpen) {
      item.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
    }
  });

  // Copiar Endereço
  document.getElementById('copy-address-btn').addEventListener('click', () => {
    copyText(ADDRESS_TEXT, 'Endereço copiado!');
  });

  // Modais Legal (LGPD / Agendamento)
  const legalModal = document.getElementById('legal-modal');
  document.getElementById('open-lgpd-btn').addEventListener('click', () => {
    document.getElementById('legal-title').textContent = 'Política de Privacidade (LGPD)';
    document.getElementById('legal-body').textContent =
      'Em conformidade com a Lei nº 13.709/2018 (LGPD), o Ateliê Sândalo Estética & Bem-Estar Ltda. (CNPJ 48.621.904/0001-32) não armazena dados pessoais em servidores externos através deste site. As informações preenchidas no configurador de ritual são utilizadas exclusivamente para gerar sua mensagem de atendimento via WhatsApp.';
    legalModal.classList.add('is-open');
    legalModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });
  document.getElementById('open-policy-btn').addEventListener('click', () => {
    document.getElementById('legal-title').textContent = 'Política de Agendamento e Reagendamento';
    document.getElementById('legal-body').textContent =
      'Todos os atendimentos são realizados com hora marcada e cabine exclusiva. Pedimos a gentileza de avisar com no mínimo 12 horas de antecedência em caso de necessidade de reagendamento, permitindo que possamos oferecer o horário a outra cliente.';
    legalModal.classList.add('is-open');
    legalModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });

  // Fechar modais (botão X, clique fora e tecla Escape)
  document.querySelectorAll('[data-close-modal]').forEach((btn) => btn.addEventListener('click', closeAllModals));
  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
      if (fsMenu.classList.contains('is-open')) setMenu(false);
    }
    if (document.getElementById('lightbox-modal').classList.contains('is-open')) {
      if (e.key === 'ArrowRight') openLightbox(activeLightboxIdx + 1);
      if (e.key === 'ArrowLeft') openLightbox(activeLightboxIdx - 1);
    }
  });
});
