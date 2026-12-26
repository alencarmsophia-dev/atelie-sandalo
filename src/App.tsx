import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  ChevronRight,
  Instagram,
  Check,
  Clock,
  ExternalLink,
  Home,
  MapPin,
  MessageCircle,
  MoveHorizontal,
  Sparkles,
  Star,
  User,
} from "lucide-react";
import { NavBar, type NavItem } from "@/components/ui/tubelight-navbar";
import { SilkShaderCanvas } from "@/components/ui/silk-shader-canvas";
import {
  NotificationIcon,
  CopiedIcon,
  HeartIcon,
  SendIcon,
  SuccessIcon,
} from "@/components/ui/animated-state-icons";
import { SandaloFooter } from "@/components/ui/sandalo-footer";
import { MenuMorphIcon } from "@/components/ui/menu-morph-icon";

type Category = "Todos" | "Facial" | "Cílios & Sobrancelhas" | "Corporal" | "Spa";

interface Treatment {
  id: string;
  name: string;
  category: Exclude<Category, "Todos">;
  duration: string;
  price: string;
  img: string;
}

const TREATMENTS: Treatment[] = [
  {
    id: "hydraglow",
    name: "HydraGlow Facial",
    category: "Facial",
    duration: "60 min · Hidratação Profunda",
    price: "R$ 240",
    img: "/assets/img/protocolo-facial.webp",
  },
  {
    id: "signature",
    name: "Ritual Sândalo Signature",
    category: "Facial",
    duration: "75 min · Luminosidade & Massagem",
    price: "R$ 290",
    img: "/assets/img/ritual-skincare.webp",
  },
  {
    id: "lashlift",
    name: "Lash Lift & Tint",
    category: "Cílios & Sobrancelhas",
    duration: "45 min · Curvatura Natural",
    price: "R$ 150",
    img: "/assets/img/protocolo-cilios.webp",
  },
  {
    id: "brow",
    name: "Brow Lamination",
    category: "Cílios & Sobrancelhas",
    duration: "45 min · Alinhamento & Nutrição",
    price: "R$ 140",
    img: "/assets/img/protocolo-brow.webp",
  },
  {
    id: "led",
    name: "LEDterapia Renovadora",
    category: "Facial",
    duration: "50 min · Colágeno & Calma",
    price: "R$ 190",
    img: "/assets/img/protocolo-led.webp",
  },
  {
    id: "laser",
    name: "Depilação a Laser",
    category: "Corporal",
    duration: "Sessão confortável · Alta precisão",
    price: "A partir de R$ 120",
    img: "/assets/img/protocolo-laser-pernas.webp",
  },
  {
    id: "massagem",
    name: "Drenagem & Modeladora",
    category: "Corporal",
    duration: "60 min · Leveza Corporal",
    price: "R$ 180",
    img: "/assets/img/protocolo-massagem.webp",
  },
  {
    id: "pedras",
    name: "Spa Pedras Quentes",
    category: "Spa",
    duration: "70 min · Relaxamento Profundo",
    price: "R$ 230",
    img: "/assets/img/protocolo-pedras.webp",
  },
];

const CATEGORIES: Category[] = [
  "Todos",
  "Facial",
  "Cílios & Sobrancelhas",
  "Corporal",
  "Spa",
];

const TIME_SLOTS = ["09:00", "10:30", "14:00", "15:30", "17:00", "18:30"];

const TESTIMONIALS = [
  {
    initials: "JM",
    name: "Juliana M.",
    service: "HydraGlow Facial",
    quote:
      "Experiência simplesmente maravilhosa. Minha pele saiu radiante na hora e o cuidado de toda a equipe faz a gente se sentir única.",
  },
  {
    initials: "CR",
    name: "Camila R.",
    service: "Ritual Sândalo Signature",
    quote:
      "O melhor protocolo facial que já fiz em Imperatriz. Ambiente silencioso, cheiroso, impecável — volto todos os meses sem falta.",
  },
  {
    initials: "SL",
    name: "Sofia L.",
    service: "Lash Lift & Brow",
    quote:
      "Fiz o Lash Lift e o Brow Lamination e ficou super natural e delicado. Atendimento pontual e carinho em cada detalhe.",
  },
];

const WHATSAPP = "5599984731371";
const ADDRESS = "Av. Bernardo Sayão, 1480 · Centro · Imperatriz – MA";

export default function App() {
  const [activeCategory, setActiveCategory] = useState<Category>("Todos");
  const [selectedTreatment, setSelectedTreatment] = useState<string>("HydraGlow Facial");
  const [selectedDate, setSelectedDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split("T")[0];
  });
  const [selectedTime, setSelectedTime] = useState("10:30");
  const [clientName, setClientName] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // Before / After slider state
  const [splitPct, setSplitPct] = useState(52);
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2400);
  };

  const navItems: NavItem[] = useMemo(
    () => [
      { name: "Início", url: "#inicio", icon: Home },
      { name: "Protocolos", url: "#tratamentos", icon: Sparkles },
      { name: "Resultados", url: "#resultados", icon: MoveHorizontal },
      { name: "Sobre", url: "#sobre", icon: User },
      { name: "Agendar", url: "#agendar", icon: Calendar },
    ],
    []
  );

  const filteredTreatments = useMemo(() => {
    if (activeCategory === "Todos") return TREATMENTS;
    return TREATMENTS.filter((t) => t.category === activeCategory);
  }, [activeCategory]);

  const scrollToBooking = (treatmentName?: string) => {
    if (treatmentName) {
      setSelectedTreatment(treatmentName);
      showToast(`${treatmentName} selecionado para agendamento`);
    }
    const el = document.getElementById("agendar");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const updateSliderFromClientX = (clientX: number) => {
    const el = sliderRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / Math.max(1, rect.width)) * 100;
    setSplitPct(Math.max(8, Math.min(92, pct)));
  };

  const handleConfirmWhatsApp = () => {
    const [y, m, d] = selectedDate.split("-");
    const brDate = y && m && d ? `${d}/${m}/${y}` : selectedDate;
    const lines = [
      "Olá Ateliê Sândalo! Gostaria de agendar um horário:",
      `• Protocolo: ${selectedTreatment}`,
      `• Data: ${brDate} às ${selectedTime}`,
      clientName.trim() ? `• Nome: ${clientName.trim()}` : null,
    ].filter(Boolean);

    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(ADDRESS);
      showToast("Endereço copiado!");
    } catch {
      showToast("Não foi possível copiar o endereço.");
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1F1814] selection:bg-[#C5A276]/30 selection:text-[#1F1814]">
      {/* #18 Tubelight Navbar original (topo no desktop, pílula elegante no mobile) */}
      <NavBar items={navItems} className="hidden md:block" />

      {/* 1. HERO VELVET ESPRESSO & CHAMPAGNE COM SILK SHADER WEBGL */}
      <section
        id="inicio"
        className="relative overflow-hidden bg-[#1B1410] text-[#FAF7F2]"
      >
        <SilkShaderCanvas />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1B1410]/45 via-transparent to-[#1B1410]/85"
        />

        {/* Cabeçalho fixo com logo S ampliada, alinhamento óptico e botão Menu <-> X sem bolha */}
        <header className="fixed top-0 left-0 right-0 z-[60] border-b border-[#DFC197]/15 bg-[#1B1410]/88 backdrop-blur-xl">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-[72px] sm:px-8 md:px-12">
            <a
              href="#inicio"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 min-w-0"
            >
              <img
                src="/assets/img/logo-sandalo-v4.png"
                alt="Ateliê Sândalo"
                className="h-11 w-11 shrink-0 object-contain sm:h-12 sm:w-12"
              />
              <div className="flex flex-col justify-center leading-none">
                <span className="font-serif text-xl font-semibold tracking-[0.07em] text-[#FAF7F2] sm:text-2xl">
                  ATELIÊ SÂNDALO
                </span>
                <span className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.24em] text-[#DFC197]">
                  Imperatriz – MA
                </span>
              </div>
            </a>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  scrollToBooking();
                }}
                className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#DFC197] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#1B1410] transition hover:bg-[#FAF7F2]"
              >
                <span>Agendar</span>
              </button>

              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
                className="flex h-10 w-10 items-center justify-center bg-transparent p-0 text-[#DFC197] transition hover:opacity-80 md:hidden"
              >
                <MenuMorphIcon open={menuOpen} size={28} color="#DFC197" />
              </button>
            </div>
          </div>
        </header>

        {/* Drawer mobile elegante controlado pelo mesmo ícone Menu <-> X */}
        <AnimatePresence>
          {menuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMenuOpen(false)}
                className="fixed inset-0 z-[50] bg-black/65 backdrop-blur-sm md:hidden"
              />
              <motion.nav
                initial={{ opacity: 0, y: -14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                aria-label="Menu principal mobile"
                className="fixed top-16 left-0 right-0 z-[55] max-h-[calc(100vh-4rem)] overflow-y-auto border-b border-[#DFC197]/20 bg-[#1B1410]/98 px-5 py-6 text-[#FAF7F2] shadow-2xl md:hidden"
              >
                <div className="space-y-2">
                  {[
                    { label: "Início", sub: "Conceito & beleza natural", href: "#inicio" },
                    { label: "Nossos Procedimentos", sub: "8 protocolos · Facial, Cílios, Laser & Spa", href: "#tratamentos" },
                    { label: "Antes & Depois", sub: "Resultados reais na pele", href: "#resultados" },
                    { label: "Sobre o Ateliê", sub: "Nossa história & avaliações 4.9★", href: "#sobre" },
                    { label: "Agendar & Mapa", sub: "Av. Bernardo Sayão, 1480", href: "#agendar" },
                  ].map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between rounded-2xl border border-[#DFC197]/15 bg-[#261D17]/80 px-4 py-3.5 transition hover:border-[#DFC197]/45"
                    >
                      <div>
                        <p className="font-serif text-lg font-medium text-[#FAF7F2]">
                          {item.label}
                        </p>
                        <p className="text-xs text-[#FAF7F2]/60">{item.sub}</p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-[#DFC197]" />
                    </a>
                  ))}
                </div>

                <div className="mt-5 space-y-3 border-t border-[#DFC197]/15 pt-5">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      scrollToBooking();
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#DFC197] px-5 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#1B1410]"
                  >
                    <Calendar className="h-4 w-4" />
                    <span>Agendar Horário</span>
                  </button>

                  <div className="flex items-center justify-between px-1 text-xs text-[#FAF7F2]/70">
                    <a
                      href={`https://wa.me/${WHATSAPP}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-[#DFC197]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#DFC197]" />
                      <span>(99) 98473-1371</span>
                    </a>
                    <a
                      href="https://www.instagram.com/ateliesandalo.itz"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-[#DFC197]"
                    >
                      <Instagram className="h-3.5 w-3.5 text-[#DFC197]" />
                      <span>@ateliesandalo.itz</span>
                    </a>
                  </div>
                </div>
              </motion.nav>
            </>
          )}
        </AnimatePresence>

        {/* Conteúdo da Hero */}
        <div className="relative z-10 mx-auto max-w-6xl px-5 pt-24 pb-14 sm:px-8 sm:pt-28 sm:pb-20 md:px-12 md:pt-32">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <p className="inline-flex items-center gap-2 rounded-full border border-[#DFC197]/30 bg-[#2A201A]/70 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#DFC197] backdrop-blur-md">
                <Sparkles className="h-3 w-3" />
                <span>Estética Avançada · Imperatriz – MA</span>
              </p>

              <h1 className="mt-5 font-serif text-5xl font-medium leading-[1.02] tracking-tight text-[#FAF7F2] sm:text-6xl lg:text-7xl">
                Realce sua{" "}
                <span className="italic text-[#DFC197]">Beleza</span>
                <br />
                Natural
              </h1>

              <p className="mt-5 max-w-lg text-sm leading-relaxed text-[#FAF7F2]/78 sm:text-base">
                Tratamentos faciais, corporais e rituais de spa personalizados para
                revelar o viço e a luminosidade da sua pele com leveza.
              </p>

              <div className="mt-7 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-3.5">
                <button
                  type="button"
                  onClick={() => scrollToBooking()}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#DFC197] px-5 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#1B1410] shadow-[0_12px_30px_rgba(197,162,118,0.28)] transition hover:bg-[#FAF7F2]"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Agendar Horário</span>
                </button>

                <a
                  href="#tratamentos"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#FAF7F2]/25 bg-[#FAF7F2]/5 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] backdrop-blur-sm transition hover:border-[#DFC197] hover:text-[#DFC197]"
                >
                  <span>Ver Protocolos</span>
                </a>
              </div>
            </motion.div>

            {/* Retrato editorial emoldurado */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="relative mx-auto max-w-md overflow-hidden rounded-t-[180px] rounded-b-[28px] border border-[#DFC197]/35 bg-[#251C17] shadow-[0_28px_70px_rgba(0,0,0,0.55)] lg:max-w-none">
                <div className="aspect-[4/4.6] sm:aspect-[16/12] w-full overflow-hidden">
                  <img
                    src="/assets/img/hero-editorial-v10.webp"
                    alt="Ateliê Sândalo — Estética Facial e Bem-Estar"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-[#DFC197]/18 bg-[#1E1713]/95 px-5 py-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#DFC197]">
                      Assinatura da Casa
                    </p>
                    <p className="mt-0.5 font-serif text-xl text-[#FAF7F2]">
                      HydraGlow Facial &amp; Ritual Sândalo
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#DFC197]/30 bg-[#DFC197]/10 px-3 py-1 text-xs font-semibold text-[#DFC197]">
                    <Star className="h-3.5 w-3.5 fill-[#DFC197]" />
                    4.9
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. 4 PILARES DO ATELIÊ COM #19 ANIMATED STATE ICONS */}
      <section className="border-b border-[#1F1814]/10 bg-[#F2ECE4]/70 py-10">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 md:px-12">
          <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
            <div className="flex flex-col gap-2.5 rounded-2xl border border-[#1F1814]/10 bg-[#FAF7F2] p-4 sm:flex-row sm:items-center">
              <SuccessIcon size={32} color="#A67E4E" className="shrink-0" />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#1F1814]">
                  Protocolos Clínicos
                </p>
                <p className="mt-0.5 text-xs text-[#6E5E53]">
                  Resultados reais e seguros
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 rounded-2xl border border-[#1F1814]/10 bg-[#FAF7F2] p-4 sm:flex-row sm:items-center">
              <HeartIcon size={32} color="#A67E4E" className="shrink-0" />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#1F1814]">
                  Ativos Selecionados
                </p>
                <p className="mt-0.5 text-xs text-[#6E5E53]">
                  Fórmulas suaves de alta pureza
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 rounded-2xl border border-[#1F1814]/10 bg-[#FAF7F2] p-4 sm:flex-row sm:items-center">
              <NotificationIcon size={32} color="#A67E4E" className="shrink-0" />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#1F1814]">
                  Especialistas
                </p>
                <p className="mt-0.5 text-xs text-[#6E5E53]">
                  Cuidado individual e sereno
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 rounded-2xl border border-[#1F1814]/10 bg-[#FAF7F2] p-4 sm:flex-row sm:items-center">
              <SendIcon size={32} color="#A67E4E" className="shrink-0" />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#1F1814]">
                  Ambiente Sereno
                </p>
                <p className="mt-0.5 text-xs text-[#6E5E53]">
                  Conforto em cada detalhe
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. NOSSOS PROCEDIMENTOS (#tratamentos) */}
      <section id="tratamentos" className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 md:px-12">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9E784B]">
                Menu de Protocolos
              </p>
              <h2 className="mt-1.5 font-serif text-4xl font-semibold tracking-tight text-[#1F1814] sm:text-5xl">
                Nossos Procedimentos
              </h2>
            </div>

            <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0">
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                      active
                        ? "bg-[#1F1814] text-[#FAF7F2]"
                        : "border border-[#1F1814]/15 bg-white text-[#5B4D44] hover:border-[#C5A276] hover:text-[#1F1814]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredTreatments.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#1F1814]/10 bg-white shadow-[0_8px_28px_rgba(31,24,20,0.05)] transition hover:border-[#C5A276]"
              >
                <div className="relative aspect-[4/3.2] overflow-hidden bg-[#EFE8DE]">
                  <img
                    src={item.img}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[#1F1814]/82 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#DFC197] backdrop-blur-sm">
                    {item.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <h3 className="font-serif text-xl font-semibold text-[#1F1814]">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#6E5E53]">{item.duration}</p>

                  <div className="mt-auto flex items-center justify-between gap-2 pt-4">
                    <span className="text-sm font-bold text-[#9E784B]">
                      {item.price}
                    </span>
                    <button
                      type="button"
                      onClick={() => scrollToBooking(item.name)}
                      className="rounded-full bg-[#1F1814] px-3.5 py-2 text-[11px] font-semibold text-[#FAF7F2] transition hover:bg-[#9E784B]"
                    >
                      Agendar
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ANTES & DEPOIS INTERATIVO (#resultados) */}
      <section
        id="resultados"
        className="border-y border-[#1F1814]/10 bg-[#F2ECE4]/75 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 md:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9E784B]">
                Resultados Visíveis
              </p>
              <h2 className="mt-1.5 font-serif text-4xl font-semibold leading-tight text-[#1F1814] sm:text-5xl">
                Antes &amp; Depois com{" "}
                <span className="italic text-[#9E784B]">leveza real.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5B4D44] sm:text-base">
                Arraste o controle sobre a imagem para comparar o viço, a
                uniformidade e a hidratação profunda após o protocolo{" "}
                <strong className="text-[#1F1814]">HydraGlow Facial</strong>.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-[#3E332C]">
                {[
                  "Textura mais uniforme desde a primeira sessão",
                  "Hidratação profunda sem aspecto oleoso",
                  "Protocolo suave sem tempo de recuperação",
                ].map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1F1814] text-[#DFC197]">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => scrollToBooking("HydraGlow Facial")}
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#1F1814] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#FAF7F2] transition hover:bg-[#9E784B]"
              >
                <Sparkles className="h-4 w-4 text-[#DFC197]" />
                <span>Quero este Protocolo</span>
              </button>
            </div>

            <div className="lg:col-span-7">
              <div
                ref={sliderRef}
                onPointerDown={(e) => {
                  draggingRef.current = true;
                  e.currentTarget.setPointerCapture(e.pointerId);
                  updateSliderFromClientX(e.clientX);
                }}
                onPointerMove={(e) => {
                  if (draggingRef.current) updateSliderFromClientX(e.clientX);
                }}
                onPointerUp={() => {
                  draggingRef.current = false;
                }}
                onPointerCancel={() => {
                  draggingRef.current = false;
                }}
                className="relative aspect-[4/3] w-full select-none overflow-hidden rounded-3xl border border-[#1F1814]/15 bg-[#E6DDD2] shadow-[0_20px_50px_rgba(31,24,20,0.14)] touch-none cursor-ew-resize"
              >
                {/* Depois (fundo) */}
                <img
                  src="/assets/img/ba-pele-depois.webp"
                  alt="Pele após protocolo HydraGlow Facial"
                  draggable={false}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                />

                {/* Antes (recortado pela esquerda) */}
                <div
                  className="pointer-events-none absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
                >
                  <img
                    src="/assets/img/ba-pele-antes.webp"
                    alt="Pele antes do protocolo HydraGlow Facial"
                    draggable={false}
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Etiquetas Antes / Depois */}
                <span className="pointer-events-none absolute top-4 left-4 rounded-full bg-[#1F1814]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FAF7F2] backdrop-blur-sm">
                  Antes
                </span>
                <span className="pointer-events-none absolute top-4 right-4 rounded-full bg-[#FAF7F2]/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1F1814] backdrop-blur-sm">
                  Depois
                </span>

                {/* Linha divisória + alça */}
                <div
                  className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-[#FAF7F2] shadow-[0_0_14px_rgba(0,0,0,0.45)]"
                  style={{ left: `${splitPct}%` }}
                >
                  <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#FAF7F2] bg-[#1F1814] text-[#DFC197] shadow-xl">
                    <MoveHorizontal className="h-4 w-4" />
                  </div>
                </div>
              </div>
              <p className="mt-3 text-center text-xs text-[#6E5E53]">
                Arraste para os lados para comparar o resultado
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SOBRE O ATELIÊ & AVALIAÇÕES (#sobre) */}
      <section id="sobre" className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 md:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-[#1F1814]/12 bg-[#EFE8DE] shadow-[0_20px_50px_rgba(31,24,20,0.1)]">
                <img
                  src="/assets/img/espaco-recepcao-v10.webp"
                  alt="Recepção do Ateliê Sândalo em Imperatriz – MA"
                  loading="lazy"
                  className="aspect-[4/4.3] w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9E784B]">
                Sobre o Ateliê
              </p>
              <h2 className="mt-1.5 font-serif text-4xl font-semibold leading-tight text-[#1F1814] sm:text-5xl">
                Beleza não é só como você parece,{" "}
                <span className="italic text-[#9E784B]">
                  é como você se sente.
                </span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5B4D44] sm:text-base">
                No <strong className="text-[#1F1814]">Ateliê Sândalo</strong>, cada
                atendimento é pensado como uma pausa de calma e cuidado verdadeiro.
                Unimos tecnologia estética avançada, ativos suaves e um ambiente
                sereno para valorizar a sua beleza natural — sem exageros e sem
                pressa.
              </p>

              <div className="mt-7 grid grid-cols-3 gap-3 sm:gap-5">
                <div className="rounded-2xl border border-[#1F1814]/10 bg-white p-4 text-center">
                  <p className="font-serif text-3xl font-semibold text-[#1F1814] sm:text-4xl">
                    8+
                  </p>
                  <p className="mt-1 text-[11px] text-[#6E5E53]">
                    Anos de Experiência
                  </p>
                </div>
                <div className="rounded-2xl border border-[#1F1814]/10 bg-white p-4 text-center">
                  <p className="font-serif text-3xl font-semibold text-[#1F1814] sm:text-4xl">
                    2.4k+
                  </p>
                  <p className="mt-1 text-[11px] text-[#6E5E53]">
                    Clientes Atendidas
                  </p>
                </div>
                <div className="rounded-2xl border border-[#1F1814]/10 bg-white p-4 text-center">
                  <p className="font-serif text-3xl font-semibold text-[#9E784B] sm:text-4xl">
                    4.9★
                  </p>
                  <p className="mt-1 text-[11px] text-[#6E5E53]">Satisfação</p>
                </div>
              </div>
            </div>
          </div>

          {/* Depoimentos reais */}
          <div className="mt-16">
            <div className="text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9E784B]">
                Depoimentos
              </p>
              <h3 className="mt-1.5 font-serif text-3xl font-semibold text-[#1F1814] sm:text-4xl">
                O Que Nossas Clientes Dizem
              </h3>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {TESTIMONIALS.map((t) => (
                <article
                  key={t.name}
                  className="flex flex-col justify-between rounded-2xl border border-[#1F1814]/10 bg-white p-6 shadow-[0_8px_24px_rgba(31,24,20,0.04)]"
                >
                  <div>
                    <div className="flex gap-1 text-[#C5A276]">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-3.5 w-3.5 fill-[#C5A276]"
                        />
                      ))}
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[#4C4038]">
                      “{t.quote}”
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-3 border-t border-[#1F1814]/8 pt-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1F1814] text-xs font-bold text-[#DFC197]">
                      {t.initials}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#1F1814]">
                        {t.name}
                      </p>
                      <p className="text-xs text-[#6E5E53]">{t.service}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. AGENDAMENTO DIRETO & GOOGLE MAPS REAL (#agendar) */}
      <section
        id="agendar"
        className="border-t border-[#1F1814]/10 bg-[#F2ECE4]/80 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 md:px-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Formulário de Agendamento */}
            <div className="rounded-3xl border border-[#1F1814]/12 bg-white p-6 shadow-[0_14px_38px_rgba(31,24,20,0.06)] sm:p-8 lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9E784B]">
                Reserva Direta
              </p>
              <h2 className="mt-1.5 font-serif text-4xl font-semibold text-[#1F1814]">
                Agende seu Horário
              </h2>
              <p className="mt-2 text-sm text-[#6E5E53]">
                Escolha o protocolo, dia e horário — confirmamos imediatamente pelo
                WhatsApp.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5B4D44]">
                    Tratamento selecionado
                  </label>
                  <select
                    value={selectedTreatment}
                    onChange={(e) => setSelectedTreatment(e.target.value)}
                    className="w-full min-w-0 appearance-none rounded-xl border border-[#1F1814]/15 bg-[#FAF7F2] px-4 py-3 text-sm text-[#1F1814] outline-none transition focus:border-[#C5A276]"
                  >
                    {TREATMENTS.map((t) => (
                      <option key={t.id} value={t.name}>
                        {t.name} ({t.price})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5B4D44]">
                      Seu nome
                    </label>
                    <input
                      type="text"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="Como podemos te chamar?"
                      className="w-full min-w-0 rounded-xl border border-[#1F1814]/15 bg-[#FAF7F2] px-4 py-3 text-sm text-[#1F1814] placeholder:text-[#6E5E53]/60 outline-none transition focus:border-[#C5A276]"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5B4D44]">
                      Melhor data
                    </label>
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full min-w-0 appearance-none rounded-xl border border-[#1F1814]/15 bg-[#FAF7F2] px-4 py-3 text-sm text-[#1F1814] outline-none transition focus:border-[#C5A276]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5B4D44]">
                    Horários disponíveis
                  </label>
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                    {TIME_SLOTS.map((slot) => {
                      const active = selectedTime === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTime(slot)}
                          className={`rounded-xl py-2.5 text-xs font-semibold transition ${
                            active
                              ? "bg-[#1F1814] text-[#DFC197]"
                              : "border border-[#1F1814]/15 bg-[#FAF7F2] text-[#4C4038] hover:border-[#C5A276]"
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col gap-3 rounded-2xl border border-[#C5A276]/30 bg-[#FAF7F2] p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9E784B]">
                      Resumo da reserva
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#1F1814]">
                      {selectedTreatment} · {selectedTime}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleConfirmWhatsApp}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1F1814] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#FAF7F2] transition hover:bg-[#9E784B]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#DFC197]" />
                    <span>Confirmar no WhatsApp</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Mapa Google Maps Real + Localização */}
            <div className="flex flex-col overflow-hidden rounded-3xl border border-[#1F1814]/12 bg-white shadow-[0_14px_38px_rgba(31,24,20,0.06)] lg:col-span-5">
              <div className="p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9E784B]">
                  Onde Estamos
                </p>
                <h3 className="mt-1 font-serif text-3xl font-semibold text-[#1F1814]">
                  Imperatriz – MA
                </h3>
                <p className="mt-2 flex items-start gap-2 text-sm text-[#5B4D44]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9E784B]" />
                  <span>{ADDRESS}</span>
                </p>
                <p className="mt-1.5 flex items-center gap-2 text-xs text-[#6E5E53]">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-[#9E784B]" />
                  <span>Seg a Sáb · 09h às 19h</span>
                </p>

                <div className="mt-4 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-2 rounded-full border border-[#1F1814]/15 bg-[#FAF7F2] px-3.5 py-2 text-xs font-semibold text-[#1F1814] transition hover:border-[#C5A276]"
                  >
                    <CopiedIcon size={18} color="#9E784B" />
                    <span>Copiar endereço</span>
                  </button>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#1F1814] px-3.5 py-2 text-xs font-semibold text-[#FAF7F2] transition hover:bg-[#9E784B]"
                  >
                    <span>Como chegar</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="mt-auto h-[260px] w-full border-t border-[#1F1814]/10 lg:h-full lg:min-h-[260px]">
                <iframe
                  title="Mapa Ateliê Sândalo em Imperatriz - MA"
                  src="https://maps.google.com/maps?q=Av.%20Bernardo%20Say%C3%A3o,%201480,%20Centro,%20Imperatriz,%20MA&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rodapé sob medida para estética & bem-estar */}
      <SandaloFooter whatsapp={WHATSAPP} />

      {/* Toast discreto */}
      {toast && (
        <div className="fixed top-5 left-1/2 z-[60] -translate-x-1/2 rounded-full border border-[#DFC197]/40 bg-[#1F1814] px-5 py-2.5 text-xs font-semibold text-[#FAF7F2] shadow-2xl">
          {toast}
        </div>
      )}
    </div>
  );
}
