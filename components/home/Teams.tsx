"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { Manrope } from "next/font/google";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

/** 1 unit = 1px of the 441px wide design */
const u = (n: number) => `calc(var(--u) * ${n})`;
const text = (
  size: number,
  line: number,
  extra?: CSSProperties,
): CSSProperties => ({
  fontSize: u(size),
  lineHeight: u(line),
  ...extra,
});

const filters = [
  { label: "Audit readiness", width: 53 },
  { label: "Continuous compliance", width: 74 },
  { label: "Regulatory change", width: 62 },
  { label: "Evidence assurance", width: 65 },
] as const;

const rows = [
  {
    columns: "172fr 136fr 101fr",
    cards: [
      {
        title: "Compliance & Risk",
        body: [
          "Keep obligations, controls and open gaps in one accountable record.",
        ],
        src: "/home/10.png",
        href: "#compliance-risk",
        maroon: true,
      },
      {
        title: "Legal & Regulatory",
        body: [
          "See the source, revision and reasoning behind each",
          "applicability review.",
        ],
        src: "/home/11.png",
        href: "#legal-regulatory",
        maroon: false,
      },
      {
        title: "Security & IT",
        body: ["Connect tests to the evidence your", "systems already hold."],
        src: "/home/12.png",
        href: "#security-it",
        maroon: true,
      },
    ],
  },
  {
    columns: "101fr 136fr 172fr",
    cards: [
      {
        title: "Trust & Vendor Teams",
        body: ["Answer reviews with scoped, current", "evidence."],
        src: "/home/13.png",
        href: "#trust-vendor",
        maroon: false,
      },
      {
        title: "Audit & Assurance",
        body: [
          "Follow each conclusion back to its source, population",
          "and reviewer.",
        ],
        src: "/home/14.png",
        href: "#audit-assurance",
        maroon: true,
      },
      {
        title: "Executive Leadership",
        body: [
          "Understand exposure, ownership and what still needs a decision.",
        ],
        src: "/home/15.png",
        href: "#executive-leadership",
        maroon: false,
      },
    ],
  },
] as const;

const organizations = [
  { label: "Technology & SaaS", href: "#technology-saas" },
  { label: "Multi-entity enterprise", href: "#multi-entity" },
  { label: "Telecommunications (design partner)", href: "#telecommunications" },
  { label: "Fintech (readiness only)", href: "#fintech" },
] as const;

export default function Teams() {
  const [active, setActive] = useState<string>(filters[0].label);

  return (
    <section
      id="teams"
      className={`${manrope.className} w-full overflow-hidden bg-[#e9eef0] text-[#1f232b] antialiased`}
      style={{ containerType: "inline-size" }}
    >
      <div
        className="[--u:1.8px] md:[--u:calc(100cqw/441)]"
        style={{ padding: `${u(17)} ${u(8)} ${u(13)} ${u(12)}` }}
      >
        <h2 className="font-bold tracking-[-0.015em]" style={text(13.4, 18)}>
          Built around the teams accountable for trust
        </h2>

        <div
          className="flex flex-wrap items-center"
          style={{ marginTop: u(3), columnGap: u(2.5), rowGap: u(4) }}
        >
          <span
            className="w-full text-[#596069] md:w-auto"
            style={text(5.4, 8, { marginRight: u(3) })}
          >
            What are you working on?
          </span>
          {filters.map((f) => (
            <button
              key={f.label}
              type="button"
              aria-pressed={active === f.label}
              onClick={() => setActive(f.label)}
              className={`whitespace-nowrap border font-bold transition-colors ${
                active === f.label
                  ? "border-[#526a74] bg-[#526a74] text-white"
                  : "border-[#8a9ca4] bg-white hover:bg-[#f5f7f8]"
              }`}
              style={text(5.4, 8, {
                minWidth: u(f.width),
                height: u(14),
                paddingInline: u(4),
                borderRadius: u(1.5),
              })}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div
          className="flex flex-col"
          style={{ marginTop: u(9), gap: u(6), marginRight: 0 }}
        >
          {rows.map((row) => (
            <div
              key={row.columns}
              className="grid grid-cols-1 md:grid-cols-[var(--cols)]"
              style={{ "--cols": row.columns, gap: u(6) } as CSSProperties}
            >
              {row.cards.map((card) => (
                <a
                  key={card.href}
                  id={card.href.slice(1)}
                  href={card.href}
                  className="group relative block overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#642532]"
                  style={{ height: u(105) }}
                >
                  <Image
                    src={card.src}
                    alt={card.title}
                    fill
                    sizes="(min-width:768px) 42vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <div
                    className={`absolute inset-x-0 bottom-0 text-white ${card.maroon ? "bg-[#642532]" : "bg-[#25282d]"}`}
                    style={{
                      height: u(40.5),
                      padding: `${u(6)} ${u(7)} 0`,
                      clipPath: `polygon(0 0, calc(100% - ${u(10)}) 0, 100% ${u(12)}, 100% 100%, 0 100%)`,
                    }}
                  >
                    <h3 className="font-bold" style={text(6.6, 9)}>
                      {card.title}
                    </h3>
                    <p
                      className="text-white/85"
                      style={text(4.6, 7, { marginTop: u(2) })}
                    >
                      {card.body.map((line) => (
                        <span
                          key={line}
                          className="md:block md:whitespace-nowrap"
                        >
                          {line}{" "}
                        </span>
                      ))}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          ))}
        </div>

        <nav
          aria-label="By organization"
          className="flex flex-wrap items-center"
          style={{ marginTop: u(10), columnGap: u(9), rowGap: u(4) }}
        >
          <span className="text-[#596069]" style={text(5.4, 8)}>
            By organization:
          </span>
          {organizations.map((o) => (
            <a
              key={o.href}
              id={o.href.slice(1)}
              href={o.href}
              className="font-bold text-[#642532] underline underline-offset-2"
              style={text(5.4, 8)}
            >
              {o.label}
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
