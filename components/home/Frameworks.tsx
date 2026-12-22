"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { Manrope } from "next/font/google";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

/** 1 unit = 1px of the 612px wide design */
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

const programs = [
  {
    id: "soc-2",
    src: "/home/8.png",
    title: "SOC 2 readiness",
    body: [
      "Audit criteria for service organizations. Planned scope:",
      "preparing controls and evidence for an independent",
      "examination. Readiness only, not an attestation.",
    ],
  },
  {
    id: "iso-27001",
    src: "/home/9.png",
    title: "ISO/IEC 27001 readiness",
    body: [
      "International standard for information security",
      "management. Planned scope: mapping and evidence",
      "preparation. Readiness only, not certification.",
    ],
  },
] as const;

const filters = ["All", "Standards", "EU law", "US law"] as const;
type Filter = (typeof filters)[number];

const library: ReadonlyArray<{
  name: string;
  type: string;
  description: string;
  group: Filter;
  href: string;
}> = [
  {
    name: "ISO/IEC 42001",
    type: "Standard, international",
    description: "Management systems for organizations that develop or use AI.",
    group: "Standards",
    href: "#iso-42001",
  },
  {
    name: "GDPR",
    type: "Regulation, EU",
    description: "Protection of personal data and the rights of individuals.",
    group: "EU law",
    href: "#gdpr",
  },
  {
    name: "EU AI Act",
    type: "Regulation, EU",
    description: "Risk-based obligations for AI systems and models.",
    group: "EU law",
    href: "#eu-ai-act",
  },
  {
    name: "NIS2",
    type: "Directive, EU",
    description:
      "Cybersecurity risk management for essential and important entities.",
    group: "EU law",
    href: "#nis2",
  },
  {
    name: "DORA",
    type: "Regulation, EU",
    description: "Digital operational resilience for financial entities.",
    group: "EU law",
    href: "#dora",
  },
  {
    name: "NIST CSF",
    type: "Framework, US",
    description: "Voluntary outcomes for managing cybersecurity risk.",
    group: "US law",
    href: "#nist-csf",
  },
  {
    name: "PCI DSS",
    type: "Standard, international",
    description: "Security requirements for payment account data.",
    group: "Standards",
    href: "#pci-dss",
  },
  {
    name: "HIPAA",
    type: "Federal law, US",
    description: "Safeguards for protected health information.",
    group: "US law",
    href: "#hipaa",
  },
];

export default function Frameworks() {
  const [filter, setFilter] = useState<Filter>("All");
  const rows = library.filter(
    (item) => filter === "All" || item.group === filter,
  );

  return (
    <section
      id="frameworks"
      className={`${manrope.className} w-full overflow-hidden bg-white text-[#1f232b] antialiased`}
      style={{ containerType: "inline-size" }}
    >
      <div
        className="[--u:1.7px] md:[--u:calc(100cqw/612)]"
        style={{ paddingBottom: u(27) }}
      >
        {/* Banner */}
        <header className="relative">
          <div className="relative w-full" style={{ height: u(145) }}>
            <Image
              src="/home/7.png"
              alt="Professional holding a book beside the scales of justice"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <div
            className="relative bg-white md:absolute md:bottom-0 md:left-0"
            style={{
              width: `min(100%, ${u(337)})`,
              height: u(63),
              padding: `${u(13)} ${u(12)} 0 ${u(21)}`,
              clipPath: `polygon(0 0, calc(100% - ${u(26)}) 0, 100% ${u(39)}, 100% 100%, 0 100%)`,
            }}
          >
            <h2
              className="font-bold tracking-[-0.015em]"
              style={text(17.6, 21.5)}
            >
              <span className="block md:whitespace-nowrap">
                Start with the requirements{" "}
              </span>
              <span className="block md:whitespace-nowrap">
                that matter to your organization
              </span>
            </h2>
          </div>
          <div
            className="absolute bottom-0 left-0 h-px bg-[#4a4e55]"
            style={{ width: u(337) }}
          />
        </header>

        <div style={{ paddingInline: u(21) }}>
          {/* Pilot cards */}
          <div
            className="grid grid-cols-1 md:grid-cols-2"
            style={{ gap: u(9), marginTop: u(13) }}
          >
            {programs.map((p) => (
              <a
                key={p.id}
                id={p.id}
                href={`#${p.id}`}
                className="flex bg-[#e9eef0] transition hover:brightness-[.98]"
                style={{ minHeight: u(92) }}
              >
                <div
                  className="relative shrink-0 self-stretch"
                  style={{ width: u(82) }}
                >
                  <Image
                    src={p.src}
                    alt=""
                    fill
                    sizes="(min-width:768px) 15vw, 30vw"
                    className="object-cover"
                  />
                </div>
                <div
                  className="min-w-0"
                  style={{ padding: `${u(10)} ${u(8)} ${u(8)} ${u(12)}` }}
                >
                  <span
                    className="inline-block bg-[#642532] font-bold text-white"
                    style={text(5.6, 8, {
                      padding: `${u(2)} ${u(4.5)}`,
                      borderRadius: u(1.5),
                    })}
                  >
                    Pilot target
                  </span>
                  <h3
                    className="font-bold"
                    style={text(11, 15, { marginTop: u(3) })}
                  >
                    {p.title}
                  </h3>
                  <p
                    className="text-[#4d535d]"
                    style={text(6.1, 9.8, { marginTop: u(4) })}
                  >
                    {p.body.map((line) => (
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

          {/* Library */}
          <div
            className="flex flex-wrap items-center border-b border-[#dde1e4]"
            style={{
              columnGap: u(10),
              rowGap: u(8),
              paddingTop: u(17),
              paddingBottom: u(8),
            }}
          >
            <h3 className="font-bold" style={text(9, 12)}>
              Educational library
            </h3>
            <div
              role="group"
              aria-label="Filter library"
              className="flex flex-wrap"
              style={{ gap: u(3) }}
            >
              {filters.map((f, i) => (
                <button
                  key={f}
                  type="button"
                  aria-pressed={filter === f}
                  onClick={() => setFilter(f)}
                  className={`border border-[#526a74] font-bold ${filter === f ? "bg-[#526a74] text-white" : "bg-white hover:bg-[#e9eef0]"}`}
                  style={text(6.5, 8, {
                    width: u([25, 54, 37, 40][i]),
                    height: u(19),
                    borderRadius: u(1.5),
                  })}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <ul>
            {rows.map((item) => (
              <li
                key={item.name}
                id={item.href.slice(1)}
                className="grid grid-cols-[1fr_auto] items-center border-b border-[#dde1e4] md:grid-cols-[var(--cols)]"
                style={
                  {
                    "--cols": `${u(118)} ${u(127)} 1fr auto`,
                    minHeight: u(24.4),
                    rowGap: u(3),
                    paddingBlock: u(3),
                  } as CSSProperties
                }
              >
                <a
                  href={item.href}
                  className="font-bold hover:underline"
                  style={text(6.5, 9)}
                >
                  {item.name}
                </a>
                <span className="text-[#5d747f]" style={text(6.3, 9)}>
                  {item.type}
                </span>
                <p className="text-[#3b414b]" style={text(6.3, 9)}>
                  {item.description}
                </p>
                <span
                  className="flex items-center justify-center justify-self-end whitespace-nowrap border border-[#526a74] font-bold text-[#3f555e]"
                  style={text(5.6, 8, {
                    width: u(83),
                    height: u(13),
                    borderRadius: u(1.5),
                  })}
                >
                  Roadmap, not offered yet
                </span>
              </li>
            ))}
          </ul>

          <a
            href="#frameworks"
            className="inline-block font-bold text-[#642532] underline underline-offset-2"
            style={text(6.7, 10, { marginTop: u(14) })}
          >
            Explore frameworks and regulations
          </a>
        </div>
      </div>
    </section>
  );
}
