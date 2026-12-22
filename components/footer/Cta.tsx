import Image from "next/image";

export default function Cta() {
  return (
    <div className="bg-[#f7f5f2] pb-[88px] pt-16 text-[#25292c]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="flex flex-col gap-6 border-b border-[#dde1e2] pb-11 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="text-[32px] font-semibold leading-[52px] tracking-[-0.025em] max-sm:leading-10 xl:text-[42px]">
            Know what applies. Prove what matters.
          </h2>
          <div className="flex shrink-0 flex-wrap items-center gap-[29px]">
            <a
              href="/request-a-demo"
              className="flex h-[52px] w-[189px] items-center justify-center rounded bg-[#662936] text-[15px] font-semibold text-white transition-colors hover:bg-[#52202b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#662936]"
            >
              Request a demo
            </a>
            <a
              href="#"
              className="text-[15px] font-semibold text-[#662936] hover:underline"
            >
              Explore the platform
            </a>
          </div>
        </div>

        <div className="grid items-center gap-6 pt-[45px] lg:grid-cols-[320px_1fr_360px] xl:grid-cols-[378px_481px_1fr]">
          <a href="/" aria-label="Zonveta home" className="w-fit pl-1">
            <Image
              src="/logo.png"
              alt="Zonveta"
              width={296}
              height={54}
              priority
              className="h-[54px] w-[296px] max-w-full object-contain object-left"
            />
          </a>
          <p className="text-[19px] font-semibold leading-7 tracking-[-0.015em]">
            Accountability. Made Provable.
          </p>
          <p className="max-w-[360px] text-sm leading-6 text-[#69757b]">
            An enterprise platform being built to{" "}
            <br className="hidden lg:block" />
            connect regulatory obligations, continuous{" "}
            <br className="hidden lg:block" />
            controls, verifiable evidence and governed AI.
          </p>
        </div>
      </div>
    </div>
  );
}
