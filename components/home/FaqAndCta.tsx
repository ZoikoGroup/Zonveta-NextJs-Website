"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { Manrope } from "next/font/google";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

/** 1 unit = 1px of the 453px wide design */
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

const faqs = [
  {
    q: "What is Zonveta?",
    a: "Zonveta is an enterprise regulatory intelligence, compliance automation and continuous assurance platform in development. Its design connects applicable requirements, control testing, evidence review and governed AI.",
  },
  {
    q: "How does Zonveta support compliance readiness?",
    a: "It structures requirements, maps controls to source evidence, and keeps review trails clear so teams can prepare for audits without manual spreadsheets.",
  },
  {
    q: "Which frameworks will Zonveta support?",
    a: "Framework coverage is planned around applicable security, privacy and governance standards, with specific mappings scoped per deployment.",
  },
  {
    q: "What is verifiable evidence?",
    a: "Evidence tied to an identifiable source, timestamp, scope and review context so auditors can trace claims back to underlying records.",
  },
  {
    q: "Can Zonveta AI make compliance decisions?",
    a: "No. AI is designed to assist with drafting, summarizing and routing under human approval rather than issuing autonomous compliance sign-offs.",
  },
  {
    q: "Can Zonveta work alongside existing tools?",
    a: "Yes. Its integration strategy is built to interoperate with approved identity, engineering and GRC platforms as connectors are qualified.",
  },
  {
    q: "Where will Zonveta operate?",
    a: "Regional availability and data-processing locations—including targeted EU, UK and US controls—will be confirmed per approved contract.",
  },
] as const;

export default function FaqAndCta() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className={`${manrope.className} w-full overflow-hidden bg-[#f5f3f0] antialiased`}
      style={{ containerType: "inline-size" }}
    >
      <div className="relative [--u:1.7px] md:[--u:calc(100cqw/453)]">
        {/* FAQ block */}
        <div className="grid grid-cols-1 gap-8 px-6 py-10 md:grid-cols-[calc(var(--u)*146)_1fr] md:gap-[calc(var(--u)*16)] md:px-[calc(var(--u)*14)] md:pt-[calc(var(--u)*16)] md:pb-[calc(var(--u)*22)]">
          {/* Left column: Heading + chamfered image */}
          <div>
            <h2
              className="font-bold tracking-[-0.02em] text-[#1f232b]"
              style={text(13.2, 15.2)}
            >
              <span className="block">Questions</span>
              <span className="block">buyers ask first</span>
            </h2>

            <div
              className="relative mt-5 overflow-hidden bg-[#d8d3cc] md:mt-[calc(var(--u)*7)]"
              style={{
                width: u(132),
                height: u(72),
                clipPath: `polygon(0 0, calc(100% - ${u(18)}) 0, 100% ${u(18)}, 100% 100%, ${u(18)} 100%, 0 calc(100% - ${u(18)}))`,
              }}
            >
              <Image
                src="/home/19.png"
                alt="Buyer reviewing compliance workspace on a laptop"
                fill
                sizes="(min-width:768px) 30vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right column: Accordion */}
          <div className="border-t border-[#d8d6d2]">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className="border-b border-[#d8d6d2]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left text-[#1f232b] transition-colors hover:text-[#642532]"
                    style={{
                      paddingTop: u(5.2),
                      paddingBottom: u(5.2),
                    }}
                  >
                    <span className="font-semibold" style={text(5.8, 8)}>
                      {item.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className="shrink-0 font-normal text-[#642532]"
                      style={text(7.2, 8)}
                    >
                      {isOpen ? "×" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      style={{
                        paddingBottom: u(6.5),
                        paddingRight: u(12),
                      }}
                    >
                      <p className="text-[#4a5158]" style={text(5.3, 7.8)}>
                        {item.a}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA banner */}
        <div
          className="relative overflow-hidden bg-[#f5f3f0]"
          style={{ height: u(126) }}
        >
          {/* Cityscape image sits below the top #f5f3f0 step */}
          <div className="absolute inset-x-0 bottom-0" style={{ top: u(14) }}>
            <Image
              src="/home/20.png"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-right"
            />
          </div>

          {/* Burgundy shape: raised left tab -> step down -> vertical edge -> bottom diagonal */}
          <div
            className="absolute inset-0 bg-[#642532]"
            style={{
              clipPath: `polygon(0 0, ${u(182)} 0, ${u(191)} ${u(14)}, ${u(228)} ${u(14)}, ${u(228)} ${u(82)}, ${u(264)} 100%, 0 100%)`,
            }}
          />

          {/* CTA copy */}
          <div
            className="relative z-10 flex h-full flex-col justify-center px-6 md:px-0 md:pl-[calc(var(--u)*14)]"
            style={{ paddingTop: u(10) }}
          >
            <h2
              className="font-bold tracking-[-0.015em] text-white"
              style={text(11.6, 13.6)}
            >
              <span className="block">Ready to explore a</span>
              <span className="block">more evidence-led</span>
              <span className="block">approach to compliance?</span>
            </h2>

            <p
              className="text-white/85"
              style={text(5.2, 7.5, { marginTop: u(4) })}
            >
              Discuss your organization&apos;s requirements, scope and pilot
              eligibility.
            </p>

            <div style={{ marginTop: u(6.5) }}>
              <a
                href="#contact"
                className="inline-flex items-center justify-center bg-white font-bold text-[#642532] transition-colors hover:bg-[#f5f3f0]"
                style={{
                  ...text(5.4, 7.5),
                  padding: `${u(3.8)} ${u(8.5)}`,
                  borderRadius: u(1.5),
                }}
              >
                Request a demo
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
