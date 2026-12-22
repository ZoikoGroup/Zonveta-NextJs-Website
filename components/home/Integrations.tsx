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

const systems = [
  {
    label: "Identity & access",
    contribute: ["User lists, role changes and", "access review exports"],
    support: ["Evidence for who had access,", "when and why"],
  },
  {
    label: "Cloud & engineering",
    contribute: ["Configuration records and", "change history"],
    support: ["Evidence for how systems were", "set up and changed"],
  },
  {
    label: "Evidence & GRC",
    contribute: ["Existing controls and", "evidence files"],
    support: ["Reuse of work already done,", "with its source"],
  },
] as const;

const connectorPaths = [
  "M101 33H107L124 64",
  "M101 64H124",
  "M101 96H107L124 64",
];

export default function Integrations() {
  const [active, setActive] = useState(0);
  const system = systems[active];

  return (
    <section
      id="integrations"
      className={`${manrope.className} w-full overflow-hidden antialiased`}
      style={{ containerType: "inline-size" }}
    >
      <div className="relative bg-[#e9eef0] [--u:1.7px] md:[--u:calc(100cqw/453)]">
        {/* Top strip with raised slate tab on the right */}
        <div className="relative" style={{ height: u(29) }}>
          <div
            className="absolute bottom-0 right-0 bg-[#4f6872]"
            style={{
              left: u(265),
              height: u(15),
              clipPath: `polygon(${u(11)} 0, 100% 0, 100% 100%, 0 100%)`,
            }}
          />
        </div>

        <div className="relative bg-[#4f6872] text-white md:h-[calc(var(--u)*198)]">
          {/* Copy */}
          <div className="relative px-6 pt-8 md:absolute md:inset-0 md:p-0">
            <div className="md:absolute md:left-[calc(var(--u)*20)] md:top-[calc(var(--u)*31)] md:w-[calc(var(--u)*182)]">
              <h2
                className="font-bold tracking-[-0.01em]"
                style={text(12.6, 16)}
              >
                <span className="block whitespace-nowrap">
                  Work with the systems
                </span>
                <span className="block whitespace-nowrap">you already use</span>
              </h2>
              <p
                className="text-white/90"
                style={text(5.5, 8.6, { marginTop: u(6) })}
              >
                <span className="md:block md:whitespace-nowrap">
                  Zonveta’s integration strategy is designed to connect
                  approved{" "}
                </span>
                <span className="md:block md:whitespace-nowrap">
                  source systems and interoperate with existing compliance
                  and{" "}
                </span>
                <span className="md:block md:whitespace-nowrap">
                  security platforms.
                </span>
              </p>
              <p
                className="text-white/90"
                style={text(5.2, 8, { marginTop: u(5) })}
              >
                <span className="md:block md:whitespace-nowrap">
                  Specific connectors, imports and APIs will be offered when
                  each is{" "}
                </span>
                <span className="md:block md:whitespace-nowrap">
                  independently qualified and authorized.
                </span>
              </p>
              <a
                href="#integrations"
                className="inline-block font-bold underline underline-offset-2"
                style={text(5.8, 8, { marginTop: u(7) })}
              >
                Explore integrations
              </a>
            </div>
          </div>

          {/* Visual with chamfered top-right & bottom-left corners */}
          <div
            className="relative mx-auto mt-8 overflow-hidden md:absolute md:left-[calc(var(--u)*206)] md:top-[calc(var(--u)*18)] md:m-0"
            style={{
              width: u(234),
              height: u(148),
              clipPath: `polygon(0 0, calc(100% - ${u(14)}) 0, 100% ${u(18)}, 100% 100%, ${u(14)} 100%, 0 calc(100% - ${u(18)}))`,
            }}
          >
            <Image
              src="/home/16.png"
              alt=""
              fill
              sizes="(min-width:768px) 52vw, 100vw"
              className="object-cover"
            />

            <svg
              viewBox="0 0 234 148"
              className="absolute inset-0 h-full w-full"
              fill="none"
              aria-hidden="true"
            >
              {connectorPaths.map((d, i) => (
                <path
                  key={d}
                  d={d}
                  stroke="#fff"
                  strokeOpacity={active === i ? 1 : 0.7}
                  strokeWidth={active === i ? 1.8 : 0.7}
                />
              ))}
            </svg>

            <div role="tablist" aria-label="System categories">
              {systems.map((s, i) => (
                <button
                  key={s.label}
                  type="button"
                  role="tab"
                  aria-selected={active === i}
                  aria-controls="system-detail"
                  onClick={() => setActive(i)}
                  className={`absolute whitespace-nowrap border text-left font-bold transition-colors ${
                    active === i
                      ? "border-white bg-[#642532] text-white"
                      : "border-white bg-white text-[#1f232b] hover:bg-[#e9eef0]"
                  }`}
                  style={text(5.8, 8, {
                    left: u(13),
                    top: u([21, 52, 83][i]),
                    width: u(88),
                    height: u(i === 2 ? 25 : 23.5),
                    paddingLeft: u(7),
                    borderRadius: u(1.5),
                  })}
                >
                  {s.label}
                </button>
              ))}
            </div>

            <div
              id="system-detail"
              role="tabpanel"
              className="absolute bg-white text-[#1f232b]"
              style={{
                left: u(124),
                top: u(21),
                width: u(99),
                height: u(87),
                padding: `${u(7)} ${u(9)} 0`,
                borderRadius: u(1.5),
              }}
            >
              <h3 className="whitespace-nowrap font-bold" style={text(5.8, 8)}>
                {system.label}
              </h3>
              <p
                className="text-[#5d747f]"
                style={text(5.2, 7, { marginTop: u(5) })}
              >
                Could contribute
              </p>
              <p
                className="whitespace-nowrap font-medium"
                style={text(5.4, 7.4)}
              >
                {system.contribute[0]}
                <br />
                {system.contribute[1]}
              </p>
              <p
                className="text-[#5d747f]"
                style={text(5.2, 7, { marginTop: u(5) })}
              >
                Would support
              </p>
              <p
                className="whitespace-nowrap font-medium"
                style={text(5.4, 7.4)}
              >
                {system.support[0]}
                <br />
                {system.support[1]}
              </p>
              <p
                className="whitespace-nowrap text-[#5d747f]"
                style={text(4.9, 7, { marginTop: u(5) })}
              >
                Design intent, not a connector list.
              </p>
            </div>
          </div>

          {/* Mobile spacing */}
          <div className="h-12 md:hidden" />

          {/* Bottom-left white notch */}
          <div
            className="absolute bottom-0 left-0 bg-white"
            style={{
              width: u(196),
              height: u(13),
              clipPath: `polygon(0 0, calc(100% - ${u(11)}) 0, 100% 100%, 0 100%)`,
            }}
          />
        </div>
      </div>
    </section>
  );
}
