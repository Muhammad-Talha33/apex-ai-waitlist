import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="relative border-t border-[#111] py-10 px-5 sm:px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-2">
          <span
            className="text-[14px] font-semibold text-[#ededed]"
            style={{ letterSpacing: "-0.02em" }}
          >
            {siteConfig.name}
          </span>
          <p className="text-[12px] text-[#333]">{siteConfig.footer.tagline}</p>
        </div>

        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {siteConfig.footer.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[12px] text-[#444] hover:text-[#888] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col items-start md:items-end gap-2">
          <div className="flex items-center gap-4">
            {siteConfig.footer.social.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="text-[12px] text-[#444] hover:text-[#888] transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>
          <p className="text-[11px] text-[#2e2e2e]">{siteConfig.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
