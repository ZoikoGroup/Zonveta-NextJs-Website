import { primaryColumns, secondaryColumns } from "./data";

type Column = {
  readonly title: string;
  readonly links: readonly string[];
};

const grid = "grid grid-cols-2 gap-x-7 gap-y-10 md:grid-cols-3 lg:grid-cols-6";

function LinkColumn({ title, links, divided }: Column & { divided?: boolean }) {
  return (
    <nav
      aria-label={title.replace("\n", " ")}
      className={divided ? "border-t border-[#3a4146] pt-11" : ""}
    >
      <h3 className="min-h-12 whitespace-pre-line text-[15px] font-bold leading-6 text-white">
        {title}
      </h3>
      <ul className="mt-4 space-y-[14px]">
        {links.map((label) => (
          <li key={label} className="leading-[22px]">
            <a
              href="#"
              className="whitespace-pre-line text-sm text-[#c3c8cb] transition-colors hover:text-white xl:whitespace-pre"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Links() {
  return (
    <div className="relative -mt-12 bg-[#25292c] pb-[60px] pt-20 [clip-path:polygon(0_48px,58%_48px,calc(58%_+_36px)_0,100%_0,100%_100%,0_100%)] lg:[clip-path:polygon(0_48px,calc(50%_+_117px)_48px,calc(50%_+_153px)_0,100%_0,100%_100%,0_100%)]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className={grid}>
          {primaryColumns.map((column) => (
            <LinkColumn key={column.title} {...column} />
          ))}
        </div>

        <div className={`${grid} mt-[50px]`}>
          {secondaryColumns.map((column) => (
            <LinkColumn key={column.title} {...column} divided />
          ))}
        </div>

        <p className="mt-12 max-w-[820px] text-[13px] leading-6 text-[#8d969b]">
          Framework, industry and jurisdiction links are planned educational
          content. They do not mean Zonveta supports or{" "}
          <br className="hidden lg:block" />
          covers that framework, industry or region today.
        </p>
      </div>
    </div>
  );
}
