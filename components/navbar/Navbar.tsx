"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Manrope } from "next/font/google";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  CircleCheck,
  Globe,
  Headset,
  LogIn,
  Menu as MenuIcon,
  X,
} from "lucide-react";
import { menus } from "./data";
import MegaMenu from "./MegaMenu";
import MobileMenu from "./MobileMenu";

const manrope = Manrope({ subsets: ["latin"] });

const panel = {
  hidden: { opacity: 0, y: -10, pointerEvents: "none" },
  show: {
    opacity: 1,
    y: 0,
    pointerEvents: "auto",
    transition: { duration: 0.22, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    y: -8,
    pointerEvents: "none",
    transition: { duration: 0.16, ease: "easeIn" },
  },
} as const;

const utility = [
  { label: "Trust & Security", icon: CircleCheck },
  { label: "Help & Support", icon: Headset, chevron: true },
  { label: "EN (US)", icon: Globe, chevron: true },
  { label: "Sign in", icon: LogIn },
];

const navClass =
  "relative flex h-12 items-center gap-2 rounded px-3 text-base font-semibold transition-colors hover:text-[#662b38]";

export default function Navbar() {
  const [active, setActive] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const open = (label: string | null) => {
    clearTimeout(timer.current);
    setActive(label);
  };
  const scheduleClose = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setActive(null), 150);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  const current = menus.find((m) => m.label === active);

  const closeOnLinkClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!(e.target as Element).closest("a")) return;
    open(null);
    setMobile(false);
  };

  const trigger = (label: string) => {
    const on = active === label;
    return (
      <a
        key={label}
        href="#"
        aria-expanded={on}
        onClick={(e) => {
          e.preventDefault();
          open(label);
        }}
        onMouseEnter={() => open(label)}
        onFocus={() => open(label)}
        className={`${navClass} ${on ? "bg-[#eef2f3] text-[#662b38]" : ""}`}
      >
        {label}
        <ChevronDown
          size={16}
          className={`transition-transform duration-200 ${on ? "rotate-180" : ""}`}
        />
        {on && (
          <span className="absolute -bottom-3.5 left-3 right-3 h-[3px] bg-[#662b38]" />
        )}
      </a>
    );
  };

  return (
    <header
      className={`${manrope.className} sticky top-0 z-50 w-full bg-white text-[#202427]`}
      onMouseEnter={() => clearTimeout(timer.current)}
      onMouseLeave={scheduleClose}
      onKeyDown={(e) => e.key === "Escape" && open(null)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && open(null)}
    >
      <div className="h-9 bg-[#e8eef0]" onMouseEnter={scheduleClose}>
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-end gap-4 px-4 text-xs sm:gap-6 sm:text-sm min-[1360px]:px-14">
          {utility.map(({ label, icon: Icon, chevron }) => (
            <a
              key={label}
              href="#"
              className="flex items-center gap-1.5 font-medium hover:text-[#662b38] sm:gap-2"
            >
              <Icon size={16} strokeWidth={1.8} aria-hidden />
              <span className="max-sm:sr-only">{label}</span>
              {chevron && <ChevronDown size={14} aria-hidden />}
            </a>
          ))}
        </div>
      </div>

      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-4 min-[1360px]:px-14">
        <a href="/" aria-label="Zonveta home" onMouseEnter={scheduleClose}>
          <Image
            src="/logo.png"
            alt="Zonveta"
            width={207}
            height={36}
            priority
            className="h-9 w-[207px] object-contain"
          />
        </a>

        <nav className="hidden items-center gap-3 xl:flex">
          {["Platform", "Solutions", "Frameworks"].map(trigger)}
          <a href="#" className={navClass} onMouseEnter={scheduleClose}>
            Integrations
          </a>
          {["Resources", "Company"].map(trigger)}
        </nav>

        <a
          href="/request-a-demo"
          onMouseEnter={scheduleClose}
          className="hidden h-12 w-[175px] items-center justify-center rounded-md bg-[#662b38] text-base font-bold text-white transition-colors hover:bg-[#52212c] xl:flex"
        >
          Request a demo
        </a>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={mobile}
          onClick={() => setMobile(!mobile)}
          className="p-2 xl:hidden"
        >
          {mobile ? <X /> : <MenuIcon />}
        </button>
      </div>

      {mobile && (
        <div
          onClick={closeOnLinkClick}
          className="absolute inset-x-0 top-full shadow-lg xl:hidden"
        >
          <MobileMenu />
        </div>
      )}
      
      <div
        onClick={closeOnLinkClick}
        className="pointer-events-none absolute inset-x-0 top-full hidden justify-center xl:flex"
      >
        <AnimatePresence>
          {current && (
            <motion.div
              key={current.label}
              variants={panel}
              initial="hidden"
              animate="show"
              exit="exit"
              className="absolute top-0"
            >
              <MegaMenu menu={current} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
