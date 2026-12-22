import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { Manrope } from "next/font/google";
import {
  ArrowRight,
  ClipboardList,
  CreditCard,
  Crosshair,
  FileText,
  Globe,
  Layers,
  Scale,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

/** 1 unit = 1px of the 732 x 315 design, scaled to the container width */
const u = (n: number) => `calc(var(--u) * ${n})`;

const box = (x: number, y: number, w?: number, h?: number): CSSProperties => ({
  position: "absolute",
  left: u(x),
  top: u(y),
  width: w === undefined ? undefined : u(w),
  height: h === undefined ? undefined : u(h),
});

const type = (size: number, line: number): CSSProperties => ({
  fontSize: u(size),
  lineHeight: u(line),
});

const AiChip = ({
  className,
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    className={className}
    style={style}
    aria-hidden="true"
  >
    <rect x="5" y="5" width="14" height="14" rx="2" />
    <path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" />
    <path
      d="M8.5 15.5 10.5 9l2 6.5M9.2 13.5h2.6M15.5 9v6.5"
      strokeWidth="1.4"
    />
  </svg>
);

const PlayIcon = ({
  className,
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    style={style}
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="11" fill="currentColor" />
    <path d="M9.5 7.5v9l7-4.5z" fill="#fff" />
  </svg>
);

const features = [
  {
    icon: Globe,
    lines: ["Global", "Regulatory", "Intelligence"],
    iconX: 27,
    textX: 49,
    href: "#regulatory-intelligence",
  },
  {
    icon: Layers,
    lines: ["Governed", "AI &", "Automation"],
    iconX: 109,
    textX: 131,
    href: "#governed-ai",
  },
  {
    icon: FileText,
    lines: ["Verifiable", "Evidence"],
    iconX: 191,
    textX: 213,
    href: "#verifiable-evidence",
  },
  {
    icon: ShieldCheck,
    lines: ["Continuous", "Assurance"],
    iconX: 265,
    textX: 287,
    href: "#continuous-assurance",
  },
] as const;

const cards = [
  {
    icon: Scale,
    lines: ["Map Obligations", "Across Jurisdictions"],
    x: 609,
    y: 89,
    w: 111,
    href: "#obligations",
  },
  {
    icon: AiChip,
    lines: ["Automate with", "Governed AI"],
    x: 600,
    y: 124,
    w: 120,
    href: "#automation",
  },
  {
    icon: Layers,
    lines: ["Generate", "Audit-Ready Evidence"],
    x: 600,
    y: 158,
    w: 120,
    href: "#audit-evidence",
  },
  {
    icon: ShieldCheck,
    lines: ["Maintain", "Continuous Assurance"],
    x: 600,
    y: 193,
    w: 120,
    href: "#assurance",
  },
] as const;

const frameworks: ReadonlyArray<{
  icon: LucideIcon;
  label: string;
  iconX: number;
  textX: number;
  href: string;
}> = [
  {
    icon: Globe,
    label: "ISO 27001",
    iconX: 174,
    textX: 194,
    href: "#iso-27001",
  },
  {
    icon: ClipboardList,
    label: "SOC 2",
    iconX: 277,
    textX: 297,
    href: "#soc-2",
  },
  {
    icon: Layers,
    label: "NIST CSF",
    iconX: 363,
    textX: 383,
    href: "#nist-csf",
  },
  { icon: Scale, label: "GDPR", iconX: 461, textX: 481, href: "#gdpr" },
  { icon: Crosshair, label: "HIPAA", iconX: 544, textX: 565, href: "#hipaa" },
  {
    icon: CreditCard,
    label: "PCI DSS",
    iconX: 630,
    textX: 650,
    href: "#pci-dss",
  },
];

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6e2a35]";

function Line({
  x,
  y,
  size,
  line,
  className,
  children,
}: {
  x: number;
  y: number;
  size: number;
  line: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={`block whitespace-nowrap ${className ?? ""}`}
      style={{ ...box(x, y - line / 2), ...type(size, line) }}
    >
      {children}
    </span>
  );
}

export default function Hero() {
  return (
    <section
      className={`${manrope.className} w-full overflow-hidden bg-white text-[#1f232b] antialiased`}
    >
      {/* Desktop and tablet */}
      <div
        className="hidden w-full md:block"
        style={{ containerType: "inline-size" }}
      >
        <div
          className="relative w-full"
          style={
            { "--u": "calc(100cqw / 732)", height: u(315) } as CSSProperties
          }
        >
          <div className="absolute inset-x-0 top-0" style={{ height: u(267) }}>
            <Image
              src="/home/1.png"
              alt="Zonveta Regulatory Command Center on a laptop over a global network"
              fill
              priority
              sizes="100vw"
              className="object-cover object-right"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,#fff_0%,rgba(255,255,255,0.94)_28%,rgba(255,255,255,0.6)_40%,rgba(255,255,255,0)_50%)]" />
          </div>

          <span className="bg-[#6e2a35]" style={box(26, 20, 24, 1)} />
          <Line
            x={55}
            y={20.5}
            size={6.9}
            line={10}
            className="font-semibold tracking-[0.035em] text-[#30343d]"
          >
            GLOBAL REGULATORY INTELLIGENCE &amp; CONTINUOUS ASSURANCE
          </Line>

          <h1 className="font-extrabold tracking-[-0.025em]">
            <Line x={25} y={50} size={28} line={32} className="text-[#1d212b]">
              Know What Applies.
            </Line>
            <Line x={25} y={82} size={28} line={32} className="text-[#6e2a35]">
              Prove What Matters.
            </Line>
          </h1>

          <p
            className="text-[#444a55]"
            style={{ ...box(26, 104), ...type(8.9, 13.8) }}
          >
            <span className="block whitespace-nowrap">
              Zonveta is being built to unify regulatory intelligence,
              compliance
            </span>
            <span className="block whitespace-nowrap">
              operations and continuous assurance in one intelligent platform,
            </span>
            <span className="block whitespace-nowrap">
              powered by governed AI and independently verifiable evidence.
            </span>
          </p>

          <a
            href="#request-demo"
            className={`flex items-center justify-center bg-gradient-to-r from-[#6e2a35] to-[#5c202b] font-semibold text-white transition hover:brightness-110 ${focus}`}
            style={{
              ...box(26, 156, 115, 26),
              ...type(8.4, 12),
              gap: u(9),
              borderRadius: u(3.5),
              boxShadow: `0 ${u(3)} ${u(8)} rgba(94,32,43,0.22)`,
            }}
          >
            Request a Demo
            <ArrowRight style={{ width: u(11), height: u(11) }} />
          </a>
          <a
            href="#how-it-works"
            className={`flex items-center justify-center border border-[#3a3e47] bg-white font-semibold transition hover:bg-gray-50 ${focus}`}
            style={{
              ...box(151, 156, 118, 26),
              ...type(8.4, 12),
              gap: u(7),
              borderRadius: u(3.5),
            }}
          >
            <PlayIcon style={{ width: u(12), height: u(12) }} />
            See How It Works
          </a>

          <Line
            x={26}
            y={194.5}
            size={6.8}
            line={10}
            className="text-[#636975]"
          >
            Controlled pilot access, subject to qualification.
          </Line>

          {features.map(({ icon: Icon, lines, iconX, textX, href }) => (
            <a key={href} href={href} className={focus}>
              <Icon strokeWidth={1.5} style={box(iconX, 215, 16, 16)} />
              <span
                className="flex flex-col justify-center whitespace-nowrap font-semibold"
                style={{ ...box(textX, 209, undefined, 28), ...type(7.3, 8.6) }}
              >
                {lines.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </span>
            </a>
          ))}
          {[101, 182, 257].map((x) => (
            <span
              key={x}
              className="bg-[#d5d7db]"
              style={box(x, 212, 0.7, 23)}
            />
          ))}

          {cards.map(({ icon: Icon, lines, x, y, w, href }) => (
            <a
              key={href}
              href={href}
              className={`flex items-center border border-white/80 bg-white/95 transition hover:bg-white ${focus}`}
              style={{
                ...box(x, y, w, 26.5),
                paddingLeft: u(7),
                gap: u(7),
                borderRadius: u(5),
                boxShadow: `0 ${u(3)} ${u(10)} rgba(31,45,70,0.16)`,
              }}
            >
              <Icon
                className="shrink-0 text-[#6e2a35]"
                strokeWidth={1.6}
                style={{ width: u(17), height: u(17) }}
              />
              <span
                className="flex flex-col whitespace-nowrap font-semibold"
                style={type(7.1, 9)}
              >
                {lines.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </span>
            </a>
          ))}

          <div
            className="absolute inset-x-0 bottom-0 bg-[#25282d]"
            style={{ height: u(48) }}
          />
          <p
            className="whitespace-nowrap text-white"
            style={{ ...box(26, 277), ...type(7.3, 9.3) }}
          >
            <span className="block font-bold">Planned Support for Leading</span>
            <span className="block font-bold">Frameworks and Regulations</span>
            <span className="block text-[#c3c6cc]">
              Pilot scope: SOC 2 and ISO 27001
            </span>
          </p>
          {[154, 258, 344, 440, 525, 610].map((x) => (
            <span
              key={x}
              className="bg-white/15"
              style={box(x, 279, 0.7, 25)}
            />
          ))}
          {frameworks.map(({ icon: Icon, label, iconX, textX, href }) => (
            <a
              key={href}
              href={href}
              className="text-white transition-opacity hover:opacity-75 focus-visible:outline focus-visible:outline-white"
            >
              <Icon strokeWidth={1.6} style={box(iconX, 284.5, 14, 14)} />
              <Line
                x={textX}
                y={291.5}
                size={7.6}
                line={11}
                className="font-bold"
              >
                {label}
              </Line>
            </a>
          ))}
        </div>
      </div>

      {/* Mobile */}
      <div className="md:hidden">
        <div className="px-5 py-8">
          <p className="flex items-center gap-2 text-[10px] font-semibold tracking-wide">
            <span className="h-px w-6 shrink-0 bg-[#6e2a35]" />
            GLOBAL REGULATORY INTELLIGENCE &amp; CONTINUOUS ASSURANCE
          </p>
          <h1 className="mt-4 text-[clamp(28px,9vw,44px)] font-extrabold leading-[1.15] tracking-[-0.025em]">
            Know What Applies.
            <span className="block text-[#6e2a35]">Prove What Matters.</span>
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#444a55]">
            Zonveta is being built to unify regulatory intelligence, compliance
            operations and continuous assurance in one intelligent platform,
            powered by governed AI and independently verifiable evidence.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href="#request-demo"
              className={`flex h-11 items-center gap-2 rounded-md bg-[#6e2a35] px-5 text-sm font-semibold text-white ${focus}`}
            >
              Request a Demo <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#how-it-works"
              className={`flex h-11 items-center gap-2 rounded-md border border-[#3a3e47] px-5 text-sm font-semibold ${focus}`}
            >
              <PlayIcon className="h-4 w-4" /> See How It Works
            </a>
          </div>
          <p className="mt-3 text-xs text-[#636975]">
            Controlled pilot access, subject to qualification.
          </p>

          <div className="relative -mx-5 mt-6 aspect-[4/3]">
            <Image
              src="/home/1.png"
              alt="Zonveta Regulatory Command Center"
              fill
              sizes="100vw"
              className="object-cover object-right"
            />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            {features.map(({ icon: Icon, lines, href }) => (
              <a
                key={href}
                href={href}
                className="flex items-center gap-2 text-xs font-semibold"
              >
                <Icon className="h-6 w-6 shrink-0" strokeWidth={1.5} />
                {lines.join(" ")}
              </a>
            ))}
          </div>
          <div className="mt-6 grid gap-3 min-[420px]:grid-cols-2">
            {cards.map(({ icon: Icon, lines, href }) => (
              <a
                key={href}
                href={href}
                className="flex items-center gap-3 rounded-lg bg-white p-3 text-xs font-semibold shadow-[0_4px_16px_rgba(31,45,70,0.14)]"
              >
                <Icon className="h-6 w-6 shrink-0 text-[#6e2a35]" />
                {lines.join(" ")}
              </a>
            ))}
          </div>
        </div>

        <div className="bg-[#25282d] px-5 py-6 text-white">
          <p className="text-sm font-bold">
            Planned Support for Leading Frameworks and Regulations
          </p>
          <p className="mt-1 text-xs text-[#c3c6cc]">
            Pilot scope: SOC 2 and ISO 27001
          </p>
          <div className="mt-4 grid grid-cols-2 gap-4 min-[420px]:grid-cols-3">
            {frameworks.map(({ icon: Icon, label, href }) => (
              <a
                key={href}
                href={href}
                className="flex items-center gap-2 text-xs font-bold"
              >
                <Icon className="h-5 w-5" strokeWidth={1.6} />
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
