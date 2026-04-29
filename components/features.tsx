import { Zap, Eye, GitBranch } from "lucide-react";
import { siteConfig } from "@/config/site";
import { BentoCard } from "@/components/ui/bento-card";
import { Reveal } from "@/components/ui/reveal";

const ICONS = { zap: Zap, eye: Eye, "git-branch": GitBranch } as const;
type IconKey = keyof typeof ICONS;

export function Features() {
  const cards = siteConfig.features.cards;
  const large = cards.find((c) => c.size === "large")!;
  const [small1, small2] = cards.filter((c) => c.size === "small");

  return (
    <section id="features" className="relative py-28 px-5 sm:px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section heading */}
        <Reveal>
          <div className="flex flex-col items-center text-center gap-3 mb-14">
            <span className="text-[11px] font-medium tracking-widest uppercase text-[#444] border border-[#1c1c1c] px-3 py-1 rounded-full">
              {siteConfig.features.sectionLabel}
            </span>
            <h2
              className="text-[clamp(1.8rem,4vw,2.8rem)] font-semibold text-[#ededed] leading-tight"
              style={{ letterSpacing: "-0.03em" }}
            >
              {siteConfig.features.sectionHeadline}
            </h2>
          </div>
        </Reveal>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Large card — 2/3 width */}
          <Reveal delay={0.1} className="md:col-span-2">
            <BentoCard className="h-full min-h-[340px] p-8 flex flex-col justify-between">
              <div className="flex flex-col gap-5">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-white/[0.04] border border-[#1c1c1c]">
                    {(() => { const Icon = ICONS[large.icon as IconKey]; return <Icon size={15} className="text-[#888]" />; })()}
                  </div>
                  <span className="text-[11px] font-medium tracking-widest uppercase text-[#555]">
                    {large.badge}
                  </span>
                </div>
                <div>
                  <h3
                    className="text-[1.35rem] font-semibold text-[#ededed] leading-tight mb-3"
                    style={{ letterSpacing: "-0.025em" }}
                  >
                    {large.title}
                  </h3>
                  <p className="text-[14px] text-[#666] leading-relaxed max-w-md">
                    {large.description}
                  </p>
                </div>
              </div>
              {large.stat && (
                <div className="flex items-end gap-3 pt-6 border-t border-[#141414] mt-6">
                  <span
                    className="text-[2.2rem] font-semibold text-[#ededed] leading-none"
                    style={{
                      letterSpacing: "-0.04em",
                      fontVariantNumeric: "tabular-nums",
                      fontFamily: "var(--font-geist-mono)",
                    }}
                  >
                    {large.stat}
                  </span>
                  <span className="text-[13px] text-[#555] pb-1">{large.statLabel}</span>
                </div>
              )}
            </BentoCard>
          </Reveal>

          {/* Small card 1 — 1/3 width */}
          <Reveal delay={0.18} className="md:col-span-1">
            <BentoCard className="h-full min-h-[340px] p-7 flex flex-col gap-5 justify-between">
              <div className="flex flex-col gap-5">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-white/[0.04] border border-[#1c1c1c]">
                    {(() => { const Icon = ICONS[small1.icon as IconKey]; return <Icon size={15} className="text-[#888]" />; })()}
                  </div>
                  <span className="text-[11px] font-medium tracking-widest uppercase text-[#555]">
                    {small1.badge}
                  </span>
                </div>
                <h3
                  className="text-[1.1rem] font-semibold text-[#ededed] leading-tight"
                  style={{ letterSpacing: "-0.025em" }}
                >
                  {small1.title}
                </h3>
                <p className="text-[13px] text-[#666] leading-relaxed">{small1.description}</p>
              </div>
              {/* Decorative dot grid */}
              <div className="grid grid-cols-6 gap-1.5 opacity-30">
                {Array.from({ length: 18 }).map((_, i) => (
                  <div
                    key={i}
                    className="aspect-square rounded-sm"
                    style={{ background: i % 4 === 0 ? "#ededed" : "#1c1c1c" }}
                  />
                ))}
              </div>
            </BentoCard>
          </Reveal>

          {/* Small card 2 — full width */}
          <Reveal delay={0.26} className="md:col-span-3">
            <BentoCard className="p-8 flex flex-col md:flex-row items-start md:items-center gap-6 justify-between">
              <div className="flex items-start gap-5">
                <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-white/[0.04] border border-[#1c1c1c] shrink-0 mt-0.5">
                  {(() => { const Icon = ICONS[small2.icon as IconKey]; return <Icon size={15} className="text-[#888]" />; })()}
                </div>
                <div>
                  <p className="text-[11px] font-medium tracking-widest uppercase text-[#555] mb-2">
                    {small2.badge}
                  </p>
                  <h3
                    className="text-[1.1rem] font-semibold text-[#ededed] leading-tight mb-2"
                    style={{ letterSpacing: "-0.025em" }}
                  >
                    {small2.title}
                  </h3>
                  <p className="text-[13px] text-[#666] leading-relaxed max-w-lg">
                    {small2.description}
                  </p>
                </div>
              </div>
              {/* Branch visualization — values come from config */}
              {small2.branches && (
                <div className="flex items-center gap-2 shrink-0 opacity-40">
                  {small2.branches.map((branch, i) => (
                    <div key={i} className="flex items-center gap-1.5">
                      {i > 0 && <div className="w-4 h-px bg-[#2a2a2a]" />}
                      <span
                        className="text-[11px] text-[#555] border border-[#1c1c1c] px-2.5 py-1 rounded-md"
                        style={{ fontFamily: "var(--font-geist-mono)" }}
                      >
                        {branch}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </BentoCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
