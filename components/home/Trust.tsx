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

const aiModes = [
  {
    label: "Observe",
    title: "Read-only visibility",
    desc: "Reviews connected evidence and surfaces gaps without making changes.",
  },
  {
    label: "Prepare",
    title: "Planned pilot scope",
    desc: "Drafts mappings, summaries and requests for a person to review.",
  },
  {
    label: "Act",
    title: "Approval-gated execution",
    desc: "Performs scoped actions only after explicit human sign-off.",
  },
  {
    label: "Reserved",
    title: "Not enabled",
    desc: "Autonomous changes remain reserved pending future qualification.",
  },
] as const;

const regions = [
  {
    label: "EU",
    title: "European Union: targeted, not yet available",
    desc: "Availability and processing locations will be confirmed per approved deployment and contract.",
  },
  {
    label: "UK",
    title: "United Kingdom: targeted, not yet available",
    desc: "UK residency and processing terms will be confirmed per approved deployment and contract.",
  },
  {
    label: "US",
    title: "United States: targeted, not yet available",
    desc: "US regional controls and processing locations will be confirmed per approved deployment and contract.",
  },
] as const;

export default function Trust() {
  const [aiActive, setAiActive] = useState(1); // Default: Prepare
  const [regionActive, setRegionActive] = useState(0); // Default: EU

  const currentAi = aiModes[aiActive];
  const currentRegion = regions[regionActive];

  return (
    <section
      id="trust"
      className={`${manrope.className} w-full overflow-hidden bg-white antialiased`}
      style={{ containerType: "inline-size" }}
    >
      <div className="relative [--u:1.7px] md:[--u:calc(100cqw/453)]">
        <div className="px-6 py-10 md:px-[calc(var(--u)*12)] md:py-[calc(var(--u)*18)]">
          {/* Header */}
          <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
            <h2
              className="font-bold tracking-[-0.02em] text-[#1f232b]"
              style={text(13.5, 16)}
            >
              Trust should be earned, not assumed
            </h2>
            <a
              href="#trust"
              className="inline-block w-fit font-bold text-[#642532] underline underline-offset-2"
              style={text(5.8, 8)}
            >
              Explore our trust approach
            </a>
          </div>

          {/* Two-column cards */}
          <div className="mt-6 grid grid-cols-1 gap-6 md:mt-[calc(var(--u)*12)] md:grid-cols-2 md:gap-[calc(var(--u)*8)]">
            {/* Card 1: Governed AI */}
            <article className="flex flex-col overflow-hidden bg-[#f5f3f0]">
              <div
                className="relative w-full overflow-hidden bg-[#1a2228]"
                style={{ height: u(66) }}
              >
                <Image
                  src="/home/17.png"
                  alt="Governed AI"
                  fill
                  sizes="(min-width:768px) 48vw, 100vw"
                  className="object-cover"
                />
              </div>

              <div
                className="flex flex-1 flex-col"
                style={{
                  padding: `${u(11)} ${u(11)} ${u(13)}`,
                }}
              >
                <h3
                  className="font-bold tracking-[-0.01em] text-[#1f232b]"
                  style={text(9.5, 12)}
                >
                  Governed AI
                </h3>
                <p
                  className="text-[#3f464e]"
                  style={text(5.6, 8, { marginTop: u(3.5) })}
                >
                  Scoped actions, approvals and traceable outcomes.
                </p>

                {/* Segmented tabs */}
                <div
                  role="tablist"
                  aria-label="Governed AI modes"
                  className="grid grid-cols-4 overflow-hidden border border-[#9ba7ad]"
                  style={{
                    marginTop: u(8),
                    borderRadius: u(1.5),
                  }}
                >
                  {aiModes.map((mode, i) => {
                    const isActive = aiActive === i;
                    return (
                      <button
                        key={mode.label}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-controls="governed-ai-panel"
                        onClick={() => setAiActive(i)}
                        className={`whitespace-nowrap font-bold transition-colors ${
                          i !== 0 ? "border-l border-[#9ba7ad]" : ""
                        } ${
                          isActive
                            ? "bg-[#642532] text-white"
                            : "bg-white text-[#1f232b] hover:bg-[#f5f3f0]"
                        }`}
                        style={text(5.6, 8, {
                          height: u(17.5),
                        })}
                      >
                        {mode.label}
                      </button>
                    );
                  })}
                </div>

                {/* Tab panel */}
                <div
                  id="governed-ai-panel"
                  role="tabpanel"
                  style={{ marginTop: u(8) }}
                >
                  <p className="font-bold text-[#1f232b]" style={text(5.8, 8)}>
                    {currentAi.title}
                  </p>
                  <p
                    className="text-[#3f464e]"
                    style={text(5.5, 8, { marginTop: u(1.5) })}
                  >
                    {currentAi.desc}
                  </p>
                </div>
              </div>
            </article>

            {/* Card 2: Regional controls */}
            <article className="flex flex-col overflow-hidden bg-[#f5f3f0]">
              <div
                className="relative w-full overflow-hidden bg-[#1a2228]"
                style={{ height: u(66) }}
              >
                <Image
                  src="/home/18.png"
                  alt="Regional controls"
                  fill
                  sizes="(min-width:768px) 48vw, 100vw"
                  className="object-cover"
                />
              </div>

              <div
                className="flex flex-1 flex-col"
                style={{
                  padding: `${u(11)} ${u(11)} ${u(13)}`,
                }}
              >
                <h3
                  className="font-bold tracking-[-0.01em] text-[#1f232b]"
                  style={text(9.5, 12)}
                >
                  Regional controls
                </h3>
                <p
                  className="text-[#3f464e]"
                  style={text(5.6, 8, { marginTop: u(3.5) })}
                >
                  EU, UK and US targeted, each independently qualified.
                </p>

                {/* Segmented tabs */}
                <div
                  role="tablist"
                  aria-label="Regional controls"
                  className="grid grid-cols-3 overflow-hidden border border-[#9ba7ad]"
                  style={{
                    marginTop: u(8),
                    borderRadius: u(1.5),
                  }}
                >
                  {regions.map((region, i) => {
                    const isActive = regionActive === i;
                    return (
                      <button
                        key={region.label}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-controls="regional-controls-panel"
                        onClick={() => setRegionActive(i)}
                        className={`whitespace-nowrap font-bold transition-colors ${
                          i !== 0 ? "border-l border-[#9ba7ad]" : ""
                        } ${
                          isActive
                            ? "bg-[#642532] text-white"
                            : "bg-white text-[#1f232b] hover:bg-[#f5f3f0]"
                        }`}
                        style={text(5.6, 8, {
                          height: u(17.5),
                        })}
                      >
                        {region.label}
                      </button>
                    );
                  })}
                </div>

                {/* Tab panel */}
                <div
                  id="regional-controls-panel"
                  role="tabpanel"
                  style={{ marginTop: u(8) }}
                >
                  <p className="font-bold text-[#1f232b]" style={text(5.8, 8)}>
                    {currentRegion.title}
                  </p>
                  <p
                    className="text-[#3f464e]"
                    style={text(5.5, 8, { marginTop: u(1.5) })}
                  >
                    {currentRegion.desc}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
