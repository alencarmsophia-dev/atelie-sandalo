const WHATSAPP_NUMBER = '5599984731371';
const ADDRESS_TEXT = 'Ateliê Sândalo — Av. Bernardo Sayão, 1180, Centro, Imperatriz - MA, CEP 65900-490';

const UNIVERSES = {
  facial: {
    tag: 'Facial & Pele',
    title: 'Pele renovada com toque gentil e alta cosmética',
    desc: 'Protocolos personalizados para devolver viço, equilibrar oleosidade e suavizar textura sem agredir a barreira cutânea.',
    imgWebp: 'assets/img/protocolo-facial.webp',
    imgJpg: 'assets/img/protocolo-facial.jpg',
    alt: 'Tratamento facial revitalizante no Ateliê Sândalo',
    items: [
      { id: 'limpeza', name: 'Limpeza de Pele Botânica', sub: 'Extração delicada, vapor de ozônio e máscara calmante · 75 min', mins: 75 },
      { id: 'hidragloss', name: 'Revitalização & Hidragloss', sub: 'Hidratação profunda com ácido hialurônico e viço imediato · 50 min', mins: 50 },
      { id: 'peeling', name: 'Peeling de Diamante + LED', sub: 'Renovação celular suave para uniformizar tom e textura · 60 min', mins: 60 },
    ],
  },
  massagem: {
    tag: 'Massagens & Corpo',
    title: 'Descompressão profunda e contornos mais leves',
    desc: 'Manobras precisas com óleos essenciais mornos para aliviar tensões, reduzir retenção de líquidos e restaurar sua energia.',
    imgWebp: 'assets/img/protocolo-massagem.webp',
    imgJpg: 'assets/img/protocolo-massagem.jpg',
    alt: 'Sessão de massagem relaxante e drenagem linfática no Ateliê Sândalo',
    items: [
      { id: 'drenagem', name: 'Drenagem Linfática Manual', sub: 'Desinchaço corporal leve, ideal para rotina intensa e pós-viagem · 60 min', mins: 60 },
      { id: 'relaxante', name: 'Massagem Relaxante Sândalo', sub: 'Aromaterapia morna com foco em ombros, cervical e costas · 60 min', mins: 60 },
      { id: 'pedras', name: 'Pedras Quentes & Modeladora', sub: 'Combinação térmica para relaxamento muscular e contorno · 75 min', mins: 75 },
    ],
  },
  cilios: {
    tag: 'Cílios & Sobrancelhas',
    title: 'Olhar marcante preservando a leveza natural',
    desc: 'Mapeamento visagista sob medida para o formato dos seus olhos, respeitando a saúde dos fios naturais.',
    imgWebp: 'assets/img/protocolo-cilios.webp',
    imgJpg: 'assets/img/protocolo-cilios.jpg',
    alt: 'Acabamento de lash lifting e design de sobrancelhas no Ateliê Sândalo',
    items: [
      { id: 'lash', name: 'Lash Lifting + Nutrição', sub: 'Curvatura e pigmentação dos seus cílios naturais sem manutenção · 50 min', mins: 50 },
      { id: 'volume', name: 'Extensão Volume Brasileiro', sub: 'Fios tecnológicos ultraleves com acabamento sofisticado · 110 min', mins: 110 },
      { id: 'brow', name: 'Design & Brow Lamination', sub: 'Alinhamento dos fios e desenho personalizado das sobrancelhas · 45 min', mins: 45 },
    ],
  },
  depilacao: {
    tag: 'Depilação & Cuidados',
    title: 'Pele lisa com conforto térmico e cuidado pós-sessão',
    desc: 'Tecnologia de resfriamento e protocolos calmantes pensados até para peles sensíveis.',
    imgWebp: 'assets/img/protocolo-depilacao.webp',
    imgJpg: 'assets/img/protocolo-depilacao.jpg',
    alt: 'Sessão de depilação suave em cabine privativa no Ateliê Sândalo',
    items: [
      { id: 'laser', name: 'Depilação a Laser LED', sub: 'Ponteira resfriada, rápida e confortável para todas as áreas · 30 min', mins: 30 },
      { id: 'cera', name: 'Depilação com Cera Morna', sub: 'Cera hidrossolúvel suave + loção botânica calmante · 40 min', mins: 40 },
      { id: 'clareamento', name: 'Clareamento Íntimo & Axilas', sub: 'Protocolo gradual seguro para uniformizar o tom da pele · 45 min', mins: 45 },
    ],
  },
};

const RITUAL_CATALOG = [
  { id: 'limpeza', label: 'Limpeza de Pele', mins: 75 },
  { id: 'hidragloss', label: 'Revitalização & Hidragloss', mins: 50 },
  { id: 'drenagem', label: 'Drenagem Linfática', mins: 60 },
  { id: 'relaxante', label: 'Massagem Relaxante', mins: 60 },
  { id: 'lash', label: 'Lash Lifting', mins: 50 },
  { id: 'volume', label: 'Volume Brasileiro', mins: 110 },
  { id: 'brow', label: 'Design & Brow Lamination', mins: 45 },
  { id: 'laser', label: 'Depilação a Laser', mins: 30 },
  { id: 'cera', label: 'Cera Morna Calmante', mins: 40 },
];

const selectedRitual = new Set(['limpeza', 'relaxante']);
let activeUniverse = 'facial';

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
  if (total <= 0) return 'Escolha ao menos 1 cuidado';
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

  const mediaWrap = document.getElementById('protocol-media');
  const sourceEl = document.getElementById('protocol-source');
  const imgEl = document.getElementById('protocol-img');
  const tagEl = document.getElementById('protocol-tag');
  const titleEl = document.getElementById('protocol-title');
  const descEl = document.getElementById('protocol-desc');
  const listEl = document.getElementById('protocol-list');

  mediaWrap.classList.add('is-swapping');
  setTimeout(() => {
    sourceEl.srcset = data.imgWebp;
    imgEl.src = data.imgJpg;
    imgEl.alt = data.alt;
    tagEl.textContent = data.tag;
    mediaWrap.classList.remove('is-swapping');
  }, 150);

  titleEl.textContent = data.title;
  descEl.textContent = data.desc;

  listEl.innerHTML = data.items.map((item) => {
    const added = selectedRitual.has(item.id);
    return `
      <div class="protocol-row">
        <div>
          <strong>${item.name}</strong>
          <span>${item.sub}</span>
        </div>
        <button type="button" class="protocol-add-btn ${added ? 'is-added' : ''}" data-add-ritual="${item.id}">
          ${added ? 'No ritual ✓' : '+ Ritual'}
        </button>
      </div>
    `;
  }).join('');
}

function renderRitualChips() {
  const wrap = document.getElementById('ritual-chips');
  if (!wrap) return;
  wrap.innerHTML = RITUAL_CATALOG.map((item) => {
    const active = selectedRitual.has(item.id);
    return `
      <button type="button" class="ritual-chip ${active ? 'is-selected' : ''}" data-ritual-id="${item.id}" aria-pressed="${active}">
        <span>${item.label}</span>
        <small>${item.mins}m</small>
      </button>
    `;
  }).join('');
}

function updateRitualSummary() {
  const chosen = RITUAL_CATALOG.filter((item) => selectedRitual.has(item.id));
  const totalMins = chosen.reduce((acc, item) => acc + item.mins, 0);
  const shift = document.getElementById('ritual-shift').value;
  const name = document.getElementById('ritual-name').value.trim();

  document.getElementById('ritual-duration').textContent = formatMinutes(totalMins);

  const greeting = name ? `Olá! Meu nome é ${name}.` : 'Olá!';
  const listText = chosen.length
    ? chosen.map((c) => `• ${c.label}`).join('\n')
    : '• Gostaria de uma indicação personalizada';

  const msg = `${greeting} Montei meu ritual no site do Ateliê Sândalo e gostaria de consultar horários:\n${listText}\n• Turno preferido: ${shift}`;

  document.getElementById('ritual-preview').textContent = msg;
  document.getElementById('ritual-wa-btn').href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  return msg;
}

document.addEventListener('DOMContentLoaded', () => {
  // Preloader sutil (<= 550ms)
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => preloader.classList.add('is-done'), 480);
  }

  // Scroll progress + header glass
  const header = document.getElementById('site-header');
  const progress = document.getElementById('scroll-progress');
  const onScroll = () => {
    const y = window.scrollY || 0;
    header.classList.toggle('is-scrolled', y > 24);
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    progress.style.transform = `scaleX(${Math.min(1, y / maxScroll)})`;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal observer
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    revealEls.forEach((el) => obs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Menu mobile minimalista com X funcional
  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('mobile-drawer-backdrop');
  const closeBtn = document.getElementById('drawer-close-btn');

  const setDrawer = (open) => {
    drawer.classList.toggle('is-open', open);
    backdrop.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  menuBtn.addEventListener('click', () => setDrawer(true));
  closeBtn.addEventListener('click', () => setDrawer(false));
  backdrop.addEventListener('click', () => setDrawer(false));
  document.querySelectorAll('.drawer-link, .drawer-cta').forEach((a) => {
    a.addEventListener('click', () => setDrawer(false));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) setDrawer(false);
  });

  // Vitrine de protocolos
  renderUniverse('facial');
  document.getElementById('protocol-tabs').addEventListener('click', (e) => {
    const btn = e.target.closest('.protocol-tab');
    if (!btn) return;
    renderUniverse(btn.dataset.universe);
  });

  document.getElementById('protocol-list').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add-ritual]');
    if (!btn) return;
    const id = btn.dataset.addRitual;
    if (selectedRitual.has(id)) {
      selectedRitual.delete(id);
      showToast('Removido do seu ritual.');
    } else {
      selectedRitual.add(id);
      showToast('Adicionado ao seu ritual! Veja no configurador abaixo.');
    }
    renderUniverse(activeUniverse);
    renderRitualChips();
    updateRitualSummary();
  });

  // Configurador de ritual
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
    const msg = updateRitualSummary();
    copyText(msg, 'Mensagem do ritual copiada!');
  });

  // Galeria horizontal controls
  const track = document.getElementById('gallery-track');
  document.getElementById('gallery-prev').addEventListener('click', () => {
    track.scrollBy({ left: -360, behavior: 'smooth' });
  });
  document.getElementById('gallery-next').addEventListener('click', () => {
    track.scrollBy({ left: 360, behavior: 'smooth' });
  });

  // FAQ acordeão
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

  // Copiar endereço
  document.getElementById('copy-address-btn').addEventListener('click', () => {
    copyText(ADDRESS_TEXT, 'Endereço copiado!');
  });
});
