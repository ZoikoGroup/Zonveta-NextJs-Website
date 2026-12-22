import { MapPin } from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter, FaYoutube } from "react-icons/fa6";

const offices = [
  {
    title: "Global Headquarters",
    city: "Sacramento, United States",
    lines: [
      "1401 21st Street, Suite R",
      "Sacramento, CA 95811",
      "United States",
    ],
  },
  {
    title: "European Headquarters",
    city: "London, United Kingdom",
    lines: [
      "167–169 Great Portland Street",
      "5th Floor, London W1W 5PF",
      "United Kingdom",
    ],
  },
  {
    title: "Pan-African Headquarters",
    city: "Johannesburg, South Africa",
    lines: [
      "9th Floor, 5th Street, Sandhurst",
      "Sandton, Johannesburg, Gauteng 2196",
      "South Africa",
    ],
  },
  {
    title: "Pan-Asian Headquarters",
    city: "Bengaluru, India",
    lines: [
      "17, 2nd Floor, 7th Main Road, II Stage",
      "Hoysala Nagar, Indiranagar, Bengaluru North",
      "Bengaluru, Karnataka 560038",
      "India",
    ],
  },
] as const;

const socials = [
  { label: "LinkedIn", Icon: FaLinkedin },
  { label: "X", Icon: FaXTwitter },
  { label: "YouTube", Icon: FaYoutube },
  { label: "GitHub", Icon: FaGithub },
] as const;

export default function Contact() {
  return (
    <div className="bg-[#526974] pb-14 pt-[79px] text-white [clip-path:polygon(0_0,40%_0,calc(40%_+_34px)_48px,100%_48px,100%_100%,0_100%)] lg:[clip-path:polygon(0_0,calc(50%_-_153px)_0,calc(50%_-_119px)_48px,100%_48px,100%_100%,0_100%)]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {offices.map((office) => (
            <div key={office.title}>
              <h3 className="text-[15px] font-bold leading-[22px]">
                {office.title}
              </h3>
              <p className="mt-[7px] flex items-center gap-2.5 text-[13px] leading-5">
                <MapPin
                  aria-hidden
                  className="size-4 shrink-0"
                  strokeWidth={1.75}
                />
                {office.city}
              </p>
              <address className="mt-3 text-[13px] not-italic leading-6 text-[#e6eaec]">
                {office.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-6 border-t border-white/25 pt-[26px] lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-5">
            <h3 className="text-sm font-bold">Connect with Zonveta</h3>
            <ul className="flex gap-2">
              {socials.map(({ label, Icon }) => (
                <li key={label}>
                  <a
                    href="#"
                    aria-label={label}
                    className="flex size-12 items-center justify-center rounded border border-white/40 transition-colors hover:bg-white/10"
                  >
                    <Icon aria-hidden className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <label htmlFor="footer-language" className="text-sm font-bold">
              Language and region
            </label>
            <select
              id="footer-language"
              defaultValue="en-US"
              className="h-12 w-[141px] appearance-none rounded-[3px] bg-white px-[18px] text-[13px] font-medium text-[#25292c]"
            >
              <option value="en-US">EN (US)</option>
            </select>
            <p className="w-[280px] text-xs leading-5 text-[#e1e6e8]">
              Changing language never changes your region or legal terms.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
