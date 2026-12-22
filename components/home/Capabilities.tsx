"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import { Manrope } from "next/font/google";
import { Check } from "lucide-react";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

/** 1 unit = 1px of the 593px wide design */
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
const rect = (x: number, y: number, w: number, h: number): CSSProperties => ({
  position: "absolute",
  left: u(x),
  top: u(y),
  width: u(w),
  height: u(h),
});

const chip = (active: boolean) =>
  `flex items-center justify-center whitespace-nowrap border font-bold ${
    active
      ? "border-[#526a74] bg-[#526a74] text-white"
      : "border-[#526a74] bg-white text-[#1f232b]"
  }`;

function RevisionDemo() {
  const [rev, setRev] = useState<2 | 3>(3);
  return (
    <>
      {([2, 3] as const).map((r, i) => (
        <button
          key={r}
          type="button"
          aria-pressed={rev === r}
          onClick={() => setRev(r)}
          className={chip(rev === r)}
          style={{
            ...rect(i ? 53 : 8, 13, 41, 14),
            ...text(5.8, 8),
            borderRadius: u(1.5),
          }}
        >
          Revision {r}
        </button>
      ))}
      <p
        className="absolute whitespace-nowrap"
        style={{ left: u(8), top: u(31), ...text(5.8, 9.4) }}
      >
        Sample rule: report within{" "}
        <span
          className="bg-white font-bold"
          style={{ padding: `${u(1)} ${u(3)}` }}
        >
          {rev === 3 ? "14 days" : "30 days"}
        </span>{" "}
        of
        <br />
        confirmation.
      </p>
    </>
  );
}

function MappingDemo() {
  return (
    <>
      <svg
        viewBox="0 0 167 62"
        className="absolute inset-0 h-full w-full"
        fill="none"
        stroke="#526a74"
        strokeWidth="0.8"
        aria-hidden="true"
      >
        <path d="M63 14H78L98 22M63 31H78L98 22M63 48H78L98 42" />
      </svg>
      {["Requirement A", "Requirement B", "Requirement C"].map((label, i) => (
        <span
          key={label}
          className="flex items-center justify-center whitespace-nowrap border border-[#cfd8dc] bg-white font-semibold"
          style={{ ...rect(13, 8 + i * 17, 50, 12), ...text(5.5, 8) }}
        >
          {label}
        </span>
      ))}
      {["Access review", "Change log"].map((label, i) => (
        <span
          key={label}
          className="flex items-center justify-center whitespace-nowrap bg-[#526a74] font-bold text-white"
          style={{ ...rect(98, 15 + i * 20, 48, 13), ...text(5.5, 8) }}
        >
          {label}
        </span>
      ))}
    </>
  );
}

function MonitoringDemo() {
  const [runs, setRuns] = useState<boolean[]>([
    true,
    true,
    false,
    true,
    true,
    true,
  ]);
  const failed = runs.filter((r) => !r).length;
  return (
    <>
      {runs.map((ok, i) => (
        <span
          key={i}
          aria-label={ok ? "Passed run" : "Exception"}
          className={`flex items-center justify-center border ${ok ? "border-[#b9c5ca] bg-white" : "border-[#25282d] bg-[#25282d] text-white"}`}
          style={{ ...rect(8 + i * 25.6, 15, 23, 14), ...text(7, 8) }}
        >
          {ok ? (
            <Check strokeWidth={2.5} style={{ width: u(7), height: u(7) }} />
          ) : (
            <strong>!</strong>
          )}
        </span>
      ))}
      <span
        className="absolute whitespace-nowrap"
        style={{ left: u(8), top: u(36), ...text(5.8, 9) }}
      >
        {failed} exception{failed === 1 ? "" : "s"} in {runs.length} runs
      </span>
      <button
        type="button"
        onClick={() => setRuns((r) => [...r.slice(1), true])}
        className={chip(false)}
        style={{
          ...rect(95, 33, 64, 14),
          ...text(5.8, 8),
          borderRadius: u(1.5),
        }}
      >
        Run a sample test
      </button>
    </>
  );
}

function ProofDemo() {
  const tabs = [
    {
      label: "Source",
      w: 37,
      note: [
        "The source shows where the record came",
        "from and when it was collected.",
      ],
    },
    {
      label: "Custody",
      w: 38,
      note: ["Custody shows who held the record", "and what happened to it."],
    },
    {
      label: "Review",
      w: 37,
      note: [
        "Review records who checked the evidence",
        "and what they decided.",
      ],
    },
    {
      label: "Proof",
      w: 39,
      note: [
        "A valid signature shows integrity and issuer. It does",
        "not establish truth.",
      ],
    },
  ] as const;
  const [active, setActive] = useState(3);
  return (
    <>
      <div
        className="flex border border-[#cfd8dc] bg-white"
        style={rect(8, 10, 153, 21)}
      >
        {tabs.map((t, i) => (
          <button
            key={t.label}
            type="button"
            aria-pressed={active === i}
            onClick={() => setActive(i)}
            className={`border-r border-[#cfd8dc] font-semibold last:border-r-0 ${active === i ? "bg-[#642532] text-white" : ""}`}
            style={{ width: u(t.w), ...text(5.8, 8) }}
          >
            {t.label}
          </button>
        ))}
      </div>
      <p
        className="absolute whitespace-nowrap"
        style={{ left: u(8), top: u(34), ...text(5.6, 9) }}
      >
        {tabs[active].note[0]}
        <br />
        {tabs[active].note[1]}
      </p>
    </>
  );
}

function RiskDemo() {
  const [checked, setChecked] = useState([true, false]);
  const open = checked.filter((c) => !c).length;
  return (
    <>
      {["Assign an owner to the gap", "Attach the missing record"].map(
        (label, i) => (
          <label
            key={label}
            className="flex cursor-pointer items-center bg-white font-semibold"
            style={{
              ...rect(8, 9 + i * 17, 152, 14),
              ...text(5.8, 8),
              paddingLeft: u(5),
              gap: u(4),
            }}
          >
            <input
              type="checkbox"
              className="peer sr-only"
              checked={checked[i]}
              onChange={() =>
                setChecked((c) => c.map((v, j) => (j === i ? !v : v)))
              }
            />
            <span
              className={`border peer-focus-visible:outline ${checked[i] ? "border-[#642532] bg-[#642532]" : "border-[#526a74] bg-white"}`}
              style={{ width: u(7.5), height: u(7.5) }}
            />
            {label}
          </label>
        ),
      )}
      <span
        className="absolute"
        style={{ left: u(8), top: u(44), ...text(5.6, 8) }}
      >
        {open ? "Sample gap still open" : "Sample gap closed"}
      </span>
    </>
  );
}

function AgentDemo() {
  const [approved, setApproved] = useState(false);
  return (
    <>
      <span
        className={chip(true)}
        style={{
          ...rect(8, 13, 48, 14),
          ...text(5.8, 8),
          borderRadius: u(1.5),
        }}
      >
        Agent drafts
      </span>
      <button
        type="button"
        aria-pressed={approved}
        onClick={() => setApproved((a) => !a)}
        className={chip(approved)}
        style={{
          ...rect(59, 13, 67, 14),
          ...text(5.8, 8),
          borderRadius: u(1.5),
        }}
      >
        Reviewer approves
      </button>
      <p
        className="absolute whitespace-nowrap"
        style={{ left: u(8), top: u(31), ...text(5.7, 9.4) }}
      >
        {approved ? (
          <>
            Response approved by the reviewer.
            <br />
            It is ready to send.
          </>
        ) : (
          <>
            Draft response prepared. Nothing is sent until
            <br />
            someone approves it.
          </>
        )}
      </p>
    </>
  );
}

const modules: ReadonlyArray<{
  title: string;
  body: readonly [string, string];
  link: string;
  href: string;
  demo: ReactNode;
}> = [
  {
    title: "Regulatory intelligence",
    body: [
      "Follow curated sources and see exactly what",
      "changed between revisions.",
    ],
    link: "Explore regulatory intelligence",
    href: "#regulatory-intelligence",
    demo: <RevisionDemo />,
  },
  {
    title: "Compliance automation",
    body: [
      "Map requirements to controls once, then reuse that",
      "work across readiness goals.",
    ],
    link: "Explore compliance automation",
    href: "#compliance-automation",
    demo: <MappingDemo />,
  },
  {
    title: "Continuous control monitoring",
    body: [
      "Run tests, record observations and link each one to",
      "its evidence.",
    ],
    link: "Explore control monitoring",
    href: "#control-monitoring",
    demo: <MonitoringDemo />,
  },
  {
    title: "Evidence & verifiable proof",
    body: [
      "Check sufficiency, keep custody and prepare signed",
      "proof for authorized recipients.",
    ],
    link: "Explore evidence and proof",
    href: "#evidence-proof",
    demo: <ProofDemo />,
  },
  {
    title: "Risk & remediation",
    body: ["Review gaps, assign owners and track each action to", "closure."],
    link: "Explore risk and remediation",
    href: "#risk-remediation",
    demo: <RiskDemo />,
  },
  {
    title: "Governed AI",
    body: [
      "Agents observe and prepare. People approve the",
      "decisions that matter.",
    ],
    link: "Explore governed AI",
    href: "#governed-ai",
    demo: <AgentDemo />,
  },
];

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      className={`${manrope.className} w-full overflow-hidden bg-[#f5f4f0] text-[#1f232b] antialiased`}
      style={{ containerType: "inline-size" }}
    >
      <div
        className="[--u:1.7px] md:[--u:calc(100cqw/593)]"
        style={{ paddingBottom: u(23) }}
      >
        <header className="relative flex flex-col-reverse md:block md:h-[calc(var(--u)*114)]">
          <div
            className="md:absolute"
            style={{
              left: u(13),
              top: u(53),
              paddingInline: "var(--pad, 0px)",
            }}
          >
            <h2
              className="px-4 font-bold tracking-[-0.015em] md:whitespace-nowrap md:px-0"
              style={text(17.8, 24)}
            >
              One platform, connected capabilities
            </h2>
            <p
              className="px-4 text-[#555b65] md:px-0"
              style={text(7.2, 10.6, { marginTop: u(3), paddingBottom: u(8) })}
            >
              <span className="md:block">
                Six modules in design, sharing one record from the first
                obligation to the final{" "}
              </span>
              <span className="md:block">
                proof. The miniatures below use fictional data, so try them.
              </span>
            </p>
          </div>
          <div
            className="relative mx-4 mt-4 h-[calc(var(--u)*82)] md:absolute md:left-[calc(var(--u)*356)] md:top-[calc(var(--u)*23)] md:m-0 md:w-[calc(var(--u)*230)]"
            style={{
              clipPath: `polygon(0 0, calc(100% - ${u(17)}) 0, 100% ${u(22)}, 100% 100%, ${u(15)} 100%, 0 calc(100% - ${u(17)}))`,
            }}
          >
            <Image
              src="/home/6.png"
              alt="Two colleagues reviewing work on a laptop"
              fill
              sizes="(min-width:768px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </header>

        <div style={{ marginInline: u(13) }}>
          <div className="bg-[#c5d1d7]" style={{ height: u(7) }} />
          <ul className="grid grid-cols-1 gap-px border border-t-0 border-[#d9dee0] bg-[#d9dee0] md:grid-cols-3">
            {modules.map((m) => (
              <li
                key={m.href}
                id={m.href.slice(1)}
                className="flex flex-col items-center bg-white md:items-stretch"
                style={{ height: u(143), padding: `${u(10)} ${u(11)} 0` }}
              >
                <div
                  className="relative shrink-0 self-center bg-[#e9eef0]"
                  style={{ width: u(167), height: u(62) }}
                >
                  {m.demo}
                </div>
                <div className="self-stretch">
                  <h3
                    className="font-bold"
                    style={text(8.6, 12, { marginTop: u(8) })}
                  >
                    {m.title}
                  </h3>
                  <p
                    className="text-[#555b65]"
                    style={text(6.1, 9.6, { marginTop: u(3) })}
                  >
                    <span className="block">{m.body[0]}</span>
                    <span className="block">{m.body[1]}</span>
                  </p>
                  <a
                    href={m.href}
                    className="inline-block font-bold text-[#642532] hover:underline"
                    style={text(6, 8, { marginTop: u(7) })}
                  >
                    {m.link}
                  </a>
                </div>
              </li>
            ))}
          </ul>
          <a
            href="#capabilities"
            className="inline-block font-bold text-[#642532] underline underline-offset-2"
            style={text(6.8, 10, { marginTop: u(13) })}
          >
            Explore all capabilities
          </a>
        </div>
      </div>
    </section>
  );
}
