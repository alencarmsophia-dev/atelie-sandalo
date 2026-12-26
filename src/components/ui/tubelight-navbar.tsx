import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface NavItem {
  name: string;
  url: string;
  icon: LucideIcon;
}

interface NavBarProps {
  items: NavItem[];
  className?: string;
}

export function NavBar({ items, className }: NavBarProps) {
  const [activeTab, setActiveTab] = useState(items[0]?.name ?? "");

  useEffect(() => {
    const ids = items
      .map((item) => item.url.replace(/^#/, ""))
      .filter(Boolean);

    const onScroll = () => {
      const scrollY = window.scrollY + window.innerHeight * 0.32;
      let current = items[0]?.name ?? "";
      for (let i = 0; i < ids.length; i++) {
        const el = document.getElementById(ids[i]);
        if (el && el.offsetTop <= scrollY) {
          current = items[i].name;
        }
      }
      setActiveTab(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  return (
    <div
      className={cn(
        "fixed bottom-3 left-1/2 z-50 -translate-x-1/2 md:bottom-auto md:top-5",
        className
      )}
    >
      <div className="flex items-center gap-1 rounded-full border border-[#C5A276]/30 bg-[#1F1814]/92 px-1.5 py-1.5 shadow-[0_14px_38px_rgba(18,13,10,0.42)] backdrop-blur-xl">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.name;

          return (
            <a
              key={item.name}
              href={item.url}
              onClick={() => setActiveTab(item.name)}
              aria-label={item.name}
              className={cn(
                "relative flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors md:px-4",
                isActive
                  ? "text-[#FAF7F2]"
                  : "text-[#FAF7F2]/70 hover:text-[#DFC197]"
              )}
            >
              <Icon size={16} strokeWidth={2} className="md:hidden" />
              <span className="hidden md:inline whitespace-nowrap">{item.name}</span>
              {isActive && (
                <motion.div
                  layoutId="sandalo-lamp"
                  className="absolute inset-0 -z-10 w-full rounded-full bg-[#C5A276]/20"
                  initial={false}
                  transition={{
                    type: "spring",
                    stiffness: 320,
                    damping: 30,
                  }}
                >
                  <div className="absolute -top-1.5 left-1/2 h-1 w-7 -translate-x-1/2 rounded-t-full bg-[#DFC197]">
                    <div className="absolute -left-2 -top-2 h-5 w-11 rounded-full bg-[#C5A276]/30 blur-md" />
                    <div className="absolute -top-1 h-4 w-7 rounded-full bg-[#DFC197]/30 blur-sm" />
                  </div>
                </motion.div>
              )}
            </a>
          );
        })}
      </div>
    </div>
  );
}
