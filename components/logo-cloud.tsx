import { siteConfig } from "@/config/site";

// ── SVG Logo Components ────────────────────────────────────────────────────────
// Each logo is a recognizable monochrome mark. currentColor inherits the parent's
// text color, so opacity and theme changes propagate automatically.

function VercelMark() {
  return (
    <svg viewBox="0 0 76 65" width="18" height="16" fill="currentColor" aria-hidden="true">
      <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" />
    </svg>
  );
}

function LinearMark() {
  return (
    <svg viewBox="0 0 100 100" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M1.22541 61.5228c-.2225-.9485.9074-1.5459 1.5963-.857l36.3469 36.347c.6888.6888.0913 1.8183-.857 1.5957C20.3712 92.578 5.0122 78.3274 1.22541 61.5228ZM.00105 46.8891c-.01725 1.2568.8776 2.353 2.0841 2.819L52.2507 99.916c.4657.1721.9521.2568 1.4397.2501 19.0703-.8851 34.5703-15.135 35.5703-33.135.0001-1.2568-.8777-2.3531-2.0841-2.8193L.77108 10.13c-.46569-.1721-.95212-.2568-1.43972-.2501C-1.38605 9.3044-1.38605 11.5938.00105 13.5751v33.314ZM5.42255 28.6155 71.3845 94.5775c-.9232.1295-1.8664.1945-2.8236.1946-19.5999 0-35.5-15.9-35.5-35.5.0001-1.2568-.8777-2.3531-2.0841-2.8193L5.42255 28.6155Z" />
    </svg>
  );
}

function FigmaMark() {
  return (
    <svg viewBox="0 0 38 57" width="13" height="19" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0ZM0 47.5C0 42.253 4.253 38 9.5 38H19v9.5C19 52.747 14.747 57 9.5 57S0 52.747 0 47.5ZM0 28.5v-.003C0 23.25 4.253 19 9.5 19H19v19H9.5C4.253 38 0 33.747 0 28.5Zm0-19C0 4.253 4.253 0 9.5 0H19v19H9.5C4.253 19 0 14.747 0 9.5ZM19 0h9.5C33.747 0 38 4.253 38 9.5S33.747 19 28.5 19H19V0Z"
      />
    </svg>
  );
}

function NotionMark() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z" />
    </svg>
  );
}

function StripeMark() {
  return (
    <svg viewBox="0 0 60 25" width="46" height="19" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M59.64 14.28h-8.06c.19 1.93 1.6 2.55 3.2 2.55 1.64 0 2.96-.37 4.05-.95v3.32a8.33 8.33 0 0 1-4.56 1.1c-4.01 0-6.83-2.5-6.83-7.48 0-4.19 2.39-7.52 6.3-7.52 3.92 0 5.96 3.28 5.96 7.5 0 .4-.04 1.26-.06 1.48zm-5.92-5.62c-1.03 0-2.17.73-2.17 2.58h4.25c0-1.85-1.07-2.58-2.08-2.58zM40.95 20.3c-1.44 0-2.32-.6-2.9-1.04l-.02 4.63-4.45.94V5.86h3.96l.09 1.05c.57-.66 1.62-1.33 3.3-1.33 3.22 0 6.01 2.86 6.01 7.48 0 5.resolveSize 2.98-7.86zM40 9.36c-1.55 0-2.17 1.23-2.17 3.09s.62 3.2 2.17 3.2 2.19-1.33 2.19-3.2-.64-3.09-2.19-3.09zm-9.34 10.61h-4.46V5.86h4.46v14.11zm-2.23-15.93c-1.41 0-2.55-1.14-2.55-2.55a2.55 2.55 0 1 1 5.1 0c0 1.41-1.14 2.55-2.55 2.55zM21.5 20.3c-1.55 0-2.44-.71-2.44-2.44V9.41h-1.9V5.86h1.9V2.3l4.45-.94v4.5h2.59v3.55H23.5v7.57c0 .6.21.76.74.76h1.85v3.55c-.51.17-1.36.31-2.59.31zm-9.34-8.7c0-1.1-.64-1.5-1.41-1.5-.77 0-1.55.44-1.55 1.5v8.37H4.73V5.86h3.96l.09 1.05c.57-.66 1.74-1.33 3.55-1.33 2.68 0 4.21 1.81 4.21 4.5v9.89H12.16V11.6z"
      />
    </svg>
  );
}

function ResendMark() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M.5 1.163A1 1 0 0 1 1.97.28l22 9.499a1 1 0 0 1 0 1.842l-22 9.498A1 1 0 0 1 .5 20.12V1.163zm2.5 2.51v6.498l8.5 1.5-8.5 1.5v6.5l19-8.25L3 3.673z" />
    </svg>
  );
}

function SupabaseMark() {
  return (
    <svg viewBox="0 0 109 113" width="16" height="17" fill="currentColor" aria-hidden="true">
      <path d="M63.708 110.284c-2.86 3.601-8.658 1.628-8.727-2.97l-1.007-67.251h45.22c8.19 0 12.758 9.46 7.605 15.8l-43.091 54.421z" />
      <path
        opacity=".5"
        d="M45.317 2.716c2.86-3.601 8.657-1.628 8.726 2.97l.442 67.251H9.983c-8.19 0-12.759-9.46-7.605-15.8L45.317 2.716z"
      />
    </svg>
  );
}

function PlanetscaleMark() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2zm-1 3v2H9v2h2v6H9v2h6v-2h-2V5h-2zm1-1a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
    </svg>
  );
}

const LOGO_MARKS: Record<string, React.ReactNode> = {
  Vercel: <VercelMark />,
  Linear: <LinearMark />,
  Figma: <FigmaMark />,
  Notion: <NotionMark />,
  Stripe: <StripeMark />,
  Resend: <ResendMark />,
  Supabase: <SupabaseMark />,
  Planetscale: <PlanetscaleMark />,
};

// ── Logo Cloud Component (Server Component — zero JS) ─────────────────────────

export function LogoCloud() {
  const logos = siteConfig.logoCloud.logos;
  const doubled = [...logos, ...logos];

  return (
    <section className="relative py-16 border-y border-[#111] overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 100% at 50% 50%, rgba(255,255,255,0.01) 0%, transparent 70%)",
        }}
      />

      <p className="text-center text-[11px] font-medium tracking-widest uppercase text-[#333] mb-10">
        {siteConfig.logoCloud.label}
      </p>

      {/* Edge fades */}
      <div
        className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to right, #000, transparent)" }}
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to left, #000, transparent)" }}
      />

      <div className="overflow-hidden">
        <div className="marquee-track">
          {doubled.map((name, i) => (
            <div
              key={i}
              className="flex items-center gap-2.5 mx-10 shrink-0 text-[#2e2e2e] hover:text-[#4a4a4a] transition-colors"
            >
              {LOGO_MARKS[name] ?? null}
              <span
                className="text-[14px] font-semibold select-none"
                style={{ letterSpacing: "-0.02em" }}
              >
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
