"use client";

import { useState, type CSSProperties, type FormEvent } from "react";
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

const inputClass =
  "w-full border border-[#8e9aa1] bg-white text-[#1f232b] outline-none transition-colors focus:border-[#642532]";

export default function BookDemo() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="book-demo"
      className={`${manrope.className} w-full overflow-hidden antialiased md:h-dvh`}
      style={{ containerType: "inline-size" }}
    >
      <div className="grid grid-cols-1 [--u:1.7px] md:h-full md:grid-cols-[calc(var(--u)*189)_1fr] md:[--u:min(calc(100cqw/453),calc(100dvh/252))]">
        {/* Left column: Dark panel with chamfered image */}
        <aside className="flex flex-col bg-[#22252a] text-white md:h-full md:overflow-hidden">
          <div
            className="relative w-full shrink-0 overflow-hidden bg-[#3a3d42]"
            style={{
              height: u(96),
              clipPath: `polygon(0 0, 100% 0, 100% calc(100% - ${u(28)}), calc(100% - ${u(26)}) 100%, 0 100%)`,
            }}
          >
            <Image
              src="/book-demo/1.png"
              alt="Reviewing compliance requirements on a tablet"
              fill
              sizes="(min-width:768px) 42vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-1 flex-col justify-between px-6 py-7 md:px-[calc(var(--u)*22)] md:py-[calc(var(--u)*12)]">
            <div>
              <h1
                className="font-bold tracking-[-0.02em] text-white"
                style={text(13, 15)}
              >
                Request a demo
              </h1>
              <p
                className="text-white/85"
                style={text(5.1, 7.2, { marginTop: u(3.5) })}
              >
                Tell us about your organization&apos;s requirements, scope and
                pilot eligibility.
              </p>
            </div>

            {/* Info list with hairline dividers */}
            <div
              className="border-t border-white/15"
              style={{ marginTop: u(9) }}
            >
              <p
                className="border-b border-white/15 text-white/85"
                style={text(4.9, 6.8, {
                  paddingTop: u(4.2),
                  paddingBottom: u(4.2),
                })}
              >
                Pilot access is controlled and subject to qualification.
              </p>
              <p
                className="border-b border-white/15 text-white/85"
                style={text(4.9, 6.8, {
                  paddingTop: u(4.2),
                  paddingBottom: u(4.2),
                })}
              >
                Planned pilot scope covers SOC 2 and ISO/IEC 27001 readiness.
              </p>
              <p
                className="text-white/85"
                style={text(4.9, 6.8, {
                  paddingTop: u(4.2),
                })}
              >
                Please do not send evidence, passwords, health information or
                confidential regulatory records.
              </p>
            </div>
          </div>
        </aside>

        {/* Right column: Form */}
        <div className="flex items-center bg-[#f7f5f0] px-6 py-8 md:h-full md:overflow-hidden md:px-[calc(var(--u)*20)] md:py-[calc(var(--u)*11)]">
          <form onSubmit={handleSubmit} className="w-full">
            {/* Group 1: About you */}
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2
                className="font-bold tracking-[-0.01em] text-[#1f232b]"
                style={text(6.2, 8)}
              >
                About you
              </h2>
              <p className="text-[#5d6870]" style={text(4.3, 5.8)}>
                All fields in this group are required. We use them to assess fit
                and reply to you.
              </p>
            </div>

            <div
              className="grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2 md:gap-x-[calc(var(--u)*7)] md:gap-y-[calc(var(--u)*5.2)]"
              style={{ marginTop: u(6) }}
            >
              <div>
                <label
                  htmlFor="firstName"
                  className="block font-semibold text-[#1f232b]"
                  style={text(4.6, 6, { marginBottom: u(1.6) })}
                >
                  First name
                </label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  required
                  className={inputClass}
                  style={{
                    ...text(5, 6.6),
                    height: u(13.5),
                    paddingInline: u(4.5),
                    borderRadius: u(1.5),
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="lastName"
                  className="block font-semibold text-[#1f232b]"
                  style={text(4.6, 6, { marginBottom: u(1.6) })}
                >
                  Last name
                </label>
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  required
                  className={inputClass}
                  style={{
                    ...text(5, 6.6),
                    height: u(13.5),
                    paddingInline: u(4.5),
                    borderRadius: u(1.5),
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="businessEmail"
                  className="block font-semibold text-[#1f232b]"
                  style={text(4.6, 6, { marginBottom: u(1.6) })}
                >
                  Business email
                </label>
                <input
                  id="businessEmail"
                  name="businessEmail"
                  type="email"
                  required
                  className={inputClass}
                  style={{
                    ...text(5, 6.6),
                    height: u(13.5),
                    paddingInline: u(4.5),
                    borderRadius: u(1.5),
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="organization"
                  className="block font-semibold text-[#1f232b]"
                  style={text(4.6, 6, { marginBottom: u(1.6) })}
                >
                  Organization
                </label>
                <input
                  id="organization"
                  name="organization"
                  type="text"
                  required
                  className={inputClass}
                  style={{
                    ...text(5, 6.6),
                    height: u(13.5),
                    paddingInline: u(4.5),
                    borderRadius: u(1.5),
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="country"
                  className="block font-semibold text-[#1f232b]"
                  style={text(4.6, 6, { marginBottom: u(1.6) })}
                >
                  Country or territory
                </label>
                <input
                  id="country"
                  name="country"
                  type="text"
                  required
                  className={inputClass}
                  style={{
                    ...text(5, 6.6),
                    height: u(13.5),
                    paddingInline: u(4.5),
                    borderRadius: u(1.5),
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="role"
                  className="block font-semibold text-[#1f232b]"
                  style={text(4.6, 6, { marginBottom: u(1.6) })}
                >
                  Role or function
                </label>
                <input
                  id="role"
                  name="role"
                  type="text"
                  required
                  className={inputClass}
                  style={{
                    ...text(5, 6.6),
                    height: u(13.5),
                    paddingInline: u(4.5),
                    borderRadius: u(1.5),
                  }}
                />
              </div>
            </div>

            {/* Group 2: Your goals (optional) */}
            <h2
              className="font-bold tracking-[-0.01em] text-[#1f232b]"
              style={text(6.2, 8, { marginTop: u(7.5) })}
            >
              Your goals (optional)
            </h2>

            <div
              className="grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2 md:gap-x-[calc(var(--u)*7)]"
              style={{ marginTop: u(4.5) }}
            >
              <div>
                <label
                  htmlFor="orgSize"
                  className="block font-semibold text-[#1f232b]"
                  style={text(4.6, 6, { marginBottom: u(1.6) })}
                >
                  Organization size
                </label>
                <select
                  id="orgSize"
                  name="orgSize"
                  defaultValue=""
                  className={inputClass}
                  style={{
                    ...text(4.9, 6.6),
                    height: u(13.5),
                    paddingInline: u(4.5),
                    borderRadius: u(1.5),
                  }}
                >
                  <option value="" disabled>
                    Choose a range
                  </option>
                  <option value="1-50">1–50</option>
                  <option value="51-250">51–250</option>
                  <option value="251-1000">251–1,000</option>
                  <option value="1001+">1,001+</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="primaryGoal"
                  className="block font-semibold text-[#1f232b]"
                  style={text(4.6, 6, { marginBottom: u(1.6) })}
                >
                  Primary goal
                </label>
                <select
                  id="primaryGoal"
                  name="primaryGoal"
                  defaultValue=""
                  className={inputClass}
                  style={{
                    ...text(4.9, 6.6),
                    height: u(13.5),
                    paddingInline: u(4.5),
                    borderRadius: u(1.5),
                  }}
                >
                  <option value="" disabled>
                    Choose a goal
                  </option>
                  <option value="soc2">SOC 2 readiness</option>
                  <option value="iso27001">ISO/IEC 27001 readiness</option>
                  <option value="continuous">Continuous assurance</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div style={{ marginTop: u(5) }}>
              <label
                htmlFor="notes"
                className="block font-semibold text-[#1f232b]"
                style={text(4.6, 6, { marginBottom: u(1.6) })}
              >
                Anything else we should know?
              </label>
              <textarea
                id="notes"
                name="notes"
                className={`${inputClass} resize-none`}
                style={{
                  ...text(5, 6.8),
                  height: u(25),
                  padding: u(4),
                  borderRadius: u(1.5),
                }}
              />
            </div>

            {/* Opt-in checkbox */}
            <label
              className="flex cursor-pointer items-center text-[#1f232b]"
              style={{ marginTop: u(5.5), gap: u(3) }}
            >
              <input
                type="checkbox"
                name="updates"
                className="accent-[#642532]"
                style={{ width: u(6), height: u(6) }}
              />
              <span style={text(4.4, 6)}>
                Send me occasional product updates. This is optional and does
                not affect your request.
              </span>
            </label>

            {/* Privacy note */}
            <p
              className="text-[#5d6870]"
              style={text(4.2, 5.8, { marginTop: u(4) })}
            >
              Your details would be handled under the Zonveta Privacy Notice, to
              be linked here with the verified legal operator before launch.
            </p>

            {/* Submit button + status */}
            <div
              className="flex flex-wrap items-center gap-4"
              style={{ marginTop: u(5.5) }}
            >
              <button
                type="submit"
                className="inline-flex items-center justify-center bg-[#642532] font-bold text-white transition-colors hover:bg-[#521d28]"
                style={{
                  ...text(5, 6.6),
                  padding: `${u(3.8)} ${u(8.5)}`,
                  borderRadius: u(1.5),
                }}
              >
                Request a demo
              </button>

              {submitted && (
                <p
                  className="font-medium text-[#642532]"
                  style={text(4.6, 6.2)}
                >
                  Thanks — your demo request has been recorded.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
