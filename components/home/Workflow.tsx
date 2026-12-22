"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { Manrope } from "next/font/google";
import { Check, ChevronDown, Clock3, Minus, TriangleAlert } from "lucide-react";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

/** 1 unit = 1px of the 476px wide design */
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

const cards = [
  {
    href: "#applicability",
    src: "/home/2.png",
    title: ["Know what applies"],
    body: [
      "Understand which obligations may apply to",
      "each legal entity and why.",
    ],
    col: 212,
    overlayW: 145,
    overlayH: 60,
    dark: true,
  },
  {
    href: "#monitoring",
    src: "/home/3.png",
    title: ["Monitor what matters"],
    body: ["Connect controls, tests", "and evidence to surface", "gaps."],
    col: 112,
    overlayW: 98,
    overlayH: 60,
    dark: false,
  },
  {
    href: "#proof",
    src: "/home/4.png",
    title: ["Demonstrate what", "happened"],
    body: [
      "Prepare scoped evidence",
      "and verifiable proof for",
      "authorized review.",
    ],
    col: 108,
    overlayW: 98,
    overlayH: 67,
    dark: false,
  },
] as const;

const steps = [
  {
    href: "#determine-scope",
    title: "1. Determine scope",
    body: [
      "Evaluate approved rules against entity facts",
      "and record uncertainty.",
    ],
  },
  {
    href: "#connect-controls",
    title: "2. Connect controls",
    body: [
      "Map requirements, run tests and separate",
      "coverage from outcomes.",
    ],
  },
  {
    href: "#assess-evidence",
    title: "3. Assess evidence",
    body: ["Check source, integrity, population and", "sufficiency."],
  },
  {
    href: "#review-share",
    title: "4. Review and share",
    body: [
      "Route material decisions to authorized",
      "reviewers; issue scoped proof only after",
      "approval.",
    ],
  },
] as const;

const icons = {
  clock: Clock3,
  alert: TriangleAlert,
  check: Check,
  minus: Minus,
} as const;

type Task = "fact" | "evidence" | "approval";

type Row = {
  title: string;
  icon: keyof typeof icons;
  status: string;
  note: string;
  detail: ReadonlyArray<readonly [string, string]>;
  task?: Task;
  action?: string;
};

function WorkflowPanel() {
  const [open, setOpen] = useState<number | null>(1);
  const [done, setDone] = useState<Record<Task, boolean>>({
    fact: false,
    evidence: false,
    approval: false,
  });
  const count = Object.values(done).filter(Boolean).length;

  const rows: Row[] = [
    {
      title: "Obligation",
      icon: "clock",
      status: "In review",
      note: "example entity scope",
      detail: [["Scope", "Example entity scope"]],
    },
    {
      title: "Applicability",
      icon: done.fact ? "check" : "alert",
      status: done.fact ? "Recorded" : "Uncertain",
      note: done.fact ? "entity fact supplied" : "missing entity fact",
      detail: [
        ["Missing", "Does Entity A serve customers in the EU?"],
        ["Rule", "Approved sample rule, version 2"],
      ],
      task: "fact",
      action: "Supply the missing fact",
    },
    {
      title: "Control test",
      icon: "check",
      status: "Pass",
      note: "sample observation",
      detail: [["Result", "Sample observation"]],
    },
    {
      title: "Evidence review",
      icon: done.evidence ? "check" : "alert",
      status: done.evidence ? "Sufficient evidence" : "Insufficient evidence",
      note: "",
      detail: [["Evidence", "Sample evidence item"]],
      task: "evidence",
      action: "Add the evidence",
    },
    {
      title: "Authorized action",
      icon: done.approval ? "check" : "clock",
      status: done.approval ? "Approved" : "Approval required",
      note: done.approval ? "by reviewer" : "not dispatched",
      detail: [["Reviewer", "Decision on the sample record"]],
      task: "approval",
      action: "Approve",
    },
    {
      title: "Proof status",
      icon: done.approval ? "check" : "minus",
      status: done.approval ? "Prepared" : "Not issued",
      note: done.approval ? "sample proof" : "review pending",
      detail: [["Proof", "Only prepared once you approve"]],
    },
  ];

  return (
    <div
      className="overflow-hidden border border-[#5a5e66] bg-[#2a2d32]"
      style={{
        borderRadius: u(3),
        boxShadow: `0 ${u(8)} ${u(20)} rgba(0,0,0,.25)`,
      }}
    >
      <div
        className="flex items-center justify-between bg-[#33363c]"
        style={{ height: u(18), paddingInline: u(7) }}
      >
        <span className="font-bold" style={text(5.6, 8)}>
          Illustrative workflow
        </span>
        <span className="text-[#b9bdc4]" style={text(5.3, 8)}>
          Fictional sample data
        </span>
      </div>

      {rows.map((row, i) => {
        const Icon = icons[row.icon];
        const active = open === i;
        const task = row.task;
        return (
          <div
            key={row.title}
            className={`border-t border-[#474b52] ${active ? "bg-[#35383e]" : ""}`}
          >
            <button
              type="button"
              aria-expanded={active}
              onClick={() => setOpen(active ? null : i)}
              className="flex w-full items-center text-left focus-visible:outline focus-visible:outline-white"
              style={{ height: u(16.2), paddingInline: u(6.5) }}
            >
              <span
                className={`flex shrink-0 items-center justify-center rounded-full border ${active ? "border-[#c4566a] bg-[#6e2a35]" : "border-[#c3c6cc]"}`}
                style={{ width: u(9.5), height: u(9.5), ...text(5, 6) }}
              >
                {i + 1}
              </span>
              <span
                className="shrink-0 font-bold"
                style={text(5.8, 8, { width: u(85), marginLeft: u(5) })}
              >
                {row.title}
              </span>
              <Icon
                className="shrink-0"
                style={{ width: u(6.5), height: u(6.5) }}
              />
              <span
                className="flex-1 truncate"
                style={text(5.3, 8, { marginLeft: u(3) })}
              >
                <strong>{row.status}</strong>{" "}
                <span className="text-[#c3c6cc]">{row.note}</span>
              </span>
              <ChevronDown
                className={`shrink-0 transition-transform ${active ? "rotate-180" : ""}`}
                style={{ width: u(7), height: u(7) }}
              />
            </button>

            {active && (
              <div
                style={{
                  paddingLeft: u(21),
                  paddingBottom: u(6),
                  paddingTop: u(1),
                }}
              >
                <dl style={text(5.2, 8)}>
                  {row.detail.map(([term, value]) => (
                    <div key={term} className="flex">
                      <dt
                        className="shrink-0 text-[#a9adb5]"
                        style={{ width: u(35) }}
                      >
                        {term}
                      </dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
                {task && (
                  <button
                    type="button"
                    disabled={
                      done[task] ||
                      (task === "approval" && !(done.fact && done.evidence))
                    }
                    onClick={() => setDone((d) => ({ ...d, [task]: true }))}
                    className="bg-white font-bold text-[#6e2a35] disabled:opacity-60"
                    style={text(5.7, 8, {
                      marginTop: u(4),
                      height: u(14),
                      paddingInline: u(5.5),
                      borderRadius: u(1.5),
                    })}
                  >
                    {row.action}
                  </button>
                )}
              </div>
            )}
          </div>
        );
      })}

      <div
        className="flex items-center justify-between border-t border-[#474b52]"
        style={{ height: u(16), paddingInline: u(7), ...text(5.2, 8) }}
      >
        <span className="text-[#c3c6cc]">{count} of 3 open items resolved</span>
        <a
          href="#workflow"
          className="font-bold underline"
          onClick={(e) => {
            e.preventDefault();
            setDone({ fact: false, evidence: false, approval: false });
            setOpen(1);
          }}
        >
          Reset the sample
        </a>
      </div>
    </div>
  );
}

export default function Workflow() {
  return (
    <div
      className={`${manrope.className} w-full overflow-hidden antialiased`}
      style={{ containerType: "inline-size" }}
    >
      <div className="[--u:1.5px] md:[--u:calc(100cqw/476)]">
        {/* Path cards */}
        <section
          className="bg-white text-[#1f232b]"
          style={{ padding: `${u(19)} ${u(16)} 0`, paddingBottom: u(27) }}
        >
          <h2 className="font-bold tracking-[-0.01em]" style={text(14, 20)}>
            A clearer path from obligation to evidence
          </h2>

          <div
            className="grid grid-cols-1 md:grid-cols-[var(--cols)]"
            style={
              {
                "--cols": cards.map((c) => `${c.col}fr`).join(" "),
                columnGap: u(6),
                rowGap: u(8),
                marginTop: u(11),
              } as CSSProperties
            }
          >
            {cards.map((card) => (
              <a
                key={card.href}
                href={card.href}
                className="group relative block overflow-hidden"
                style={{ height: u(155) }}
              >
                <Image
                  src={card.src}
                  alt={card.title.join(" ")}
                  fill
                  sizes="(min-width:768px) 45vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.02]"
                />
                <div
                  className={`absolute bottom-0 left-0 ${card.dark ? "bg-[#642532] text-white" : "bg-white text-[#1f232b]"}`}
                  style={{
                    width: u(card.overlayW),
                    height: u(card.overlayH),
                    padding: `${u(9)} ${u(9)} 0`,
                    clipPath: `polygon(0 0, calc(100% - ${u(18)}) 0, 100% ${u(18)}, 100% 100%, 0 100%)`,
                  }}
                >
                  <h3 className="font-bold" style={text(7, 9)}>
                    {card.title.map((t) => (
                      <span key={t} className="block whitespace-nowrap">
                        {t}
                      </span>
                    ))}
                  </h3>
                  <p
                    className={card.dark ? "text-white/90" : "text-[#4a505a]"}
                    style={text(5.6, 9, { marginTop: u(4) })}
                  >
                    {card.body.map((t) => (
                      <span key={t} className="block whitespace-nowrap">
                        {t}
                      </span>
                    ))}
                  </p>
                </div>
              </a>
            ))}
          </div>

          <p
            className="flex flex-col md:flex-row"
            style={text(5.6, 8, { marginTop: u(8), columnGap: u(7) })}
          >
            <span className="text-[#4f6b78]">
              A question it should help you answer:
            </span>
            <strong>
              Does this rule change reach our Irish subsidiary, and what fact
              are we missing?
            </strong>
          </p>
        </section>

        {/* Lifecycle */}
        <section
          id="lifecycle"
          className="relative bg-[#2a2c30] text-white"
          style={{ padding: `${u(32)} ${u(13)} ${u(23)} ${u(16)}` }}
        >
          <div
            className="absolute right-0 top-0 bg-white"
            style={{
              left: u(190),
              height: u(16),
              clipPath: `polygon(0 0, 100% 0, 100% 100%, ${u(11)} 100%)`,
            }}
          />

          <div
            className="flex flex-wrap items-end justify-between"
            style={{ gap: u(8) }}
          >
            <h2 className="font-bold" style={text(13.6, 16)}>
              From regulatory change
              <span className="block">to defensible evidence</span>
            </h2>
            <a
              href="#lifecycle"
              className="font-bold underline underline-offset-2"
              style={text(5.7, 8)}
            >
              Explore the lifecycle
            </a>
          </div>

          <ol
            className="grid grid-cols-2 md:grid-cols-4"
            style={{ marginTop: u(12), rowGap: u(12) }}
          >
            {steps.map((step, i) => (
              <li key={step.href}>
                <div className="flex items-center" style={{ height: u(7) }}>
                  <span
                    className={`shrink-0 rounded-full border ${i === 0 ? "border-[#c4566a]" : "border-[#8fa3b0]"}`}
                    style={{ width: u(5.5), height: u(5.5) }}
                  />
                  <span
                    className={`h-px flex-1 ${i === 0 ? "bg-[#c4566a]" : "bg-[#646a73]"}`}
                  />
                </div>
                <a
                  href={step.href}
                  className="block"
                  style={{ marginTop: u(8), paddingRight: u(5) }}
                >
                  <h3 className="font-bold" style={text(6.8, 10)}>
                    {step.title}
                  </h3>
                  <p
                    className="text-[#b4b8bf]"
                    style={text(5.3, 7.6, { marginTop: u(2) })}
                  >
                    {step.body.map((t) => (
                      <span key={t} className="block">
                        {t}
                      </span>
                    ))}
                  </p>
                </a>
              </li>
            ))}
          </ol>

          <div
            className="relative flex flex-col md:block"
            style={{ marginTop: u(17) }}
          >
            <div
              className="relative w-full md:w-[58.4%]"
              style={{ height: u(111) }}
            >
              <Image
                src="/home/5.png"
                alt="Professional reviewing compliance records on a laptop"
                fill
                sizes="(min-width:768px) 60vw, 100vw"
                className="object-cover"
              />
            </div>
            <div
              className="flex flex-col justify-center bg-white text-[#1f232b] md:absolute md:right-0 md:w-[47%]"
              style={{
                top: u(12),
                minHeight: u(86),
                padding: `${u(10)} ${u(12)}`,
              }}
            >
              <p className="text-[#6b717c]" style={text(5.3, 8)}>
                Sample consequence. Fictional data
              </p>
              <p
                className="font-bold"
                style={text(6.9, 10, { marginTop: u(4) })}
              >
                Entity A is marked uncertain because one fact is missing.
                <span className="block">The gap is recorded, not guessed.</span>
              </p>
              <p style={text(5.3, 8, { marginTop: u(5) })}>
                <strong>Recorded:</strong> rule version, entity facts, open
                question
              </p>
            </div>
          </div>

          <hr className="border-[#4a4e55]" style={{ marginTop: u(7) }} />

          <div
            id="workflow"
            className="grid grid-cols-1 items-center md:grid-cols-[216fr_231fr]"
            style={{ marginTop: u(30), rowGap: u(16) }}
          >
            <div>
              <h2 className="font-bold" style={text(10, 14)}>
                Work through one record yourself
              </h2>
              <p
                className="text-[#d3d6db]"
                style={text(5.9, 9.2, { marginTop: u(5) })}
              >
                <span className="md:block">
                  Three items are open in this sample. Supply the missing fact,
                  add the{" "}
                </span>
                <span className="md:block">
                  evidence, then decide as the reviewer. Proof is only prepared
                  once{" "}
                </span>
                <span className="md:block">you approve.</span>
              </p>
            </div>
            <WorkflowPanel />
          </div>
        </section>
      </div>
    </div>
  );
}
