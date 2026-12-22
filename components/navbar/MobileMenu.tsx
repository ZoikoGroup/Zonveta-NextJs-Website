"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { menus } from "./data";

const collapse = {
  hidden: { height: 0, opacity: 0 },
  show: { height: "auto", opacity: 1 },
} as const;

export default function MobileMenu() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="max-h-[calc(100vh-112px)] overflow-y-auto border-t border-[#dce3e6] bg-white px-5 py-3">
      {menus.map((menu) => (
        <div key={menu.label} className="border-b border-[#dce3e6]">
          <button
            type="button"
            aria-expanded={open === menu.label}
            onClick={() => setOpen(open === menu.label ? null : menu.label)}
            className="flex w-full items-center justify-between py-3.5 text-base font-semibold"
          >
            {menu.label}
            <ChevronDown
              size={18}
              className={`transition-transform ${open === menu.label ? "rotate-180" : ""}`}
            />
          </button>
          <AnimatePresence initial={false}>
            {open === menu.label && (
              <motion.div
                variants={collapse}
                initial="hidden"
                animate="show"
                exit="hidden"
                className="overflow-hidden"
              >
                {menu.columns.map((col) => (
                  <div key={col.heading} className="pb-4">
                    <p className="mb-2 text-[13px] font-semibold text-[#4d6973]">
                      {col.heading}
                    </p>
                    {col.items.map(({ icon: Icon, title, desc, href }) => (
                      <a key={title} href={href} className="flex gap-3 py-2">
                        <Icon
                          size={18}
                          className="mt-0.5 shrink-0 text-[#662b38]"
                        />
                        <span>
                          <span className="block text-sm font-bold">
                            {title}
                          </span>
                          <span className="block text-[13px] text-[#5d676d]">
                            {desc}
                          </span>
                        </span>
                      </a>
                    ))}
                    {col.note && (
                      <p className="mt-2 bg-[#f5f4f1] p-3 text-[13px] text-[#5d676d]">
                        {col.note}
                      </p>
                    )}
                  </div>
                ))}
                {menu.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="block pb-3 text-sm font-bold text-[#662b38]"
                  >
                    {link.label}
                  </a>
                ))}
                {menu.footnote && (
                  <p className="pb-3 text-xs text-[#5d676d]">{menu.footnote}</p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
      <a href="#" className="block py-3.5 text-base font-semibold">
        Integrations
      </a>
      <a
        href="/request-a-demo"
        className="mt-2 block rounded-md bg-[#662b38] py-3 text-center font-bold text-white"
      >
        Request a demo
      </a>
    </div>
  );
}
