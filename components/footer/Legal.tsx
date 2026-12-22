import { legalLinks, utilityLinks } from "./data";

export default function Legal() {
  return (
    <div className="bg-[#25292c]">
      <nav
        aria-label="Utility"
        className="mx-auto flex min-h-[72px] max-w-[1440px] flex-wrap items-center gap-x-8 gap-y-3 px-6 py-4 lg:px-12"
      >
        {utilityLinks.map((label) => (
          <a
            key={label}
            href="#"
            className="text-sm font-semibold leading-5 text-white hover:underline"
          >
            {label}
          </a>
        ))}
      </nav>

      <div className="border-t border-[#3a4146] pb-[43px] pt-[19px]">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <p className="text-[13px] leading-5 text-[#8d969b]">
            © 2026 [Zonveta legal entity, to be verified]. All rights reserved.
          </p>
          <nav
            aria-label="Legal"
            className="mt-[19px] flex flex-wrap gap-x-8 gap-y-3"
          >
            {legalLinks.map((label) => (
              <a
                key={label}
                href="#"
                className="text-[13px] leading-5 text-[#c3c8cb] hover:text-white"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
