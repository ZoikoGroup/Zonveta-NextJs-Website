import Image from "next/image";
import type { Menu } from "./data";

export default function MegaMenu({ menu }: { menu: Menu }) {
  return (
    <div
      style={{ width: menu.width }}
      className="max-h-[calc(100vh-112px)] max-w-[calc(100vw-32px)] overflow-y-auto rounded-b-lg border border-[#d9dfe2] bg-white shadow-[0_16px_40px_rgba(20,30,36,0.18)]"
    >
      <div className="flex" style={{ minHeight: menu.height }}>
        <div
          className="grid flex-1 gap-5 pb-6 pl-7 pr-5 pt-[26px]"
          style={{
            gridTemplateColumns: `repeat(${menu.columns.length}, minmax(0, 1fr))`,
          }}
        >
          {menu.columns.map((col) => (
            <div key={col.heading}>
              <h3 className="border-b border-[#dce3e6] pb-[9px] text-[13px] font-semibold leading-[18px] text-[#4d6973]">
                {col.heading}
              </h3>
              <ul className="mt-[18px] flex flex-col gap-5">
                {col.items.map(({ icon: Icon, title, desc, href }) => (
                  <li key={title}>
                    <a
                      href={href}
                      className="group relative flex items-start gap-3.5 rounded outline-none before:absolute before:-inset-2 before:rounded before:transition-colors hover:before:bg-[#f5f4f1] focus-visible:before:bg-[#f5f4f1]"
                    >
                      <span className="relative grid h-10 w-10 shrink-0 place-items-center bg-[#e9eef0] text-[#662b38] transition-colors [clip-path:polygon(0_0,calc(100%-9px)_0,100%_9px,100%_100%,0_100%)] group-hover:bg-[#662b38] group-hover:text-white">
                        <Icon size={18} strokeWidth={1.7} aria-hidden />
                      </span>
                      <span className="relative min-w-0">
                        <span className="block text-base font-bold leading-5 text-[#202427] group-hover:text-[#662b38]">
                          {title}
                        </span>
                        <span className="block text-sm leading-[18px] text-[#5d676d]">
                          {desc}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              {col.note && (
                <p className="mt-5 rounded bg-[#f5f4f1] p-4 text-[13px] leading-[19px] text-[#5d676d]">
                  {col.note}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="relative shrink-0" style={{ width: menu.imageWidth }}>
          <Image
            src={menu.image}
            alt=""
            fill
            sizes={`${menu.imageWidth}px`}
            className="object-cover"
          />
          <div className="absolute bottom-0 left-0 right-7 bg-[#662b38] px-[22px] py-5 text-white [clip-path:polygon(0_0,calc(100%-32px)_0,100%_32px,100%_100%,0_100%)]">
            <p className="text-lg font-bold leading-6">{menu.caption.title}</p>
            <p className="mt-0.5 text-sm leading-[18px] text-white/90">
              {menu.caption.sub}
            </p>
          </div>
        </div>
      </div>

      <div className="flex min-h-14 items-center justify-between gap-6 bg-[#25292c] px-8">
        <div className="flex gap-8">
          {menu.links.map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              className="flex items-center gap-2.5 text-base font-bold text-white hover:underline"
            >
              <Icon size={18} aria-hidden />
              {label}
            </a>
          ))}
        </div>
        {menu.footnote && (
          <p className="text-right text-sm text-[#b9c0c4]">{menu.footnote}</p>
        )}
      </div>
    </div>
  );
}
