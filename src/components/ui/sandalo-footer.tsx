import { Instagram, MapPin, MessageCircle, Clock } from "lucide-react";

interface SandaloFooterProps {
  whatsapp: string;
}

export function SandaloFooter({ whatsapp }: SandaloFooterProps) {
  return (
    <footer className="border-t border-[#C5A276]/25 bg-[#1B1410] text-[#FAF7F2] pt-16 pb-28 md:pb-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 md:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src="/assets/img/logo-sandalo-v4.png"
                alt="Ateliê Sândalo"
                className="h-11 w-11 object-contain"
              />
              <div>
                <p className="font-serif text-2xl font-semibold tracking-[0.06em] text-[#FAF7F2]">
                  ATELIÊ SÂNDALO
                </p>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#DFC197]">
                  Estética Avançada &amp; Bem-Estar
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#FAF7F2]/70">
              Estética facial, corporal e rituais de bem-estar pensados para realçar
              a sua beleza natural com leveza, calma e precisão clínica.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3 text-sm text-[#FAF7F2]/80">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DFC197]">
              Atendimento
            </p>
            <p className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A276]" />
              <span>Av. Bernardo Sayão, 1480 · Centro · Imperatriz – MA</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-[#C5A276]" />
              <span>Seg a Sáb · 09h às 19h</span>
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C5A276]/40 bg-[#271E18] px-3.5 py-1.5 text-xs font-medium text-[#FAF7F2] transition hover:border-[#DFC197] hover:text-[#DFC197]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#DFC197]" />
                <span>(99) 98473-1371</span>
              </a>
              <a
                href="https://www.instagram.com/ateliesandalo.itz"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF7F2]/15 bg-[#271E18] px-3.5 py-1.5 text-xs font-medium text-[#FAF7F2]/85 transition hover:border-[#DFC197] hover:text-[#DFC197]"
              >
                <Instagram className="h-3.5 w-3.5 text-[#DFC197]" />
                <span>@ateliesandalo.itz</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DFC197]">
              Navegação
            </p>
            <ul className="space-y-2 text-[#FAF7F2]/75">
              <li>
                <a href="#inicio" className="transition hover:text-[#DFC197]">
                  Início
                </a>
              </li>
              <li>
                <a href="#tratamentos" className="transition hover:text-[#DFC197]">
                  Tratamentos
                </a>
              </li>
              <li>
                <a href="#resultados" className="transition hover:text-[#DFC197]">
                  Antes &amp; Depois
                </a>
              </li>
              <li>
                <a href="#sobre" className="transition hover:text-[#DFC197]">
                  Sobre o Ateliê
                </a>
              </li>
              <li>
                <a href="#agendar" className="transition hover:text-[#DFC197]">
                  Agendar Horário
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[#FAF7F2]/10 pt-6 text-xs text-[#FAF7F2]/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Ateliê Sândalo · Imperatriz – MA. Todos os direitos reservados.</p>
          <p>Estética Avançada &amp; Rituais de Bem-Estar</p>
        </div>
      </div>
    </footer>
  );
}
