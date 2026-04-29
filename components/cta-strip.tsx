import { siteConfig } from "@/config/site";
import { WaitlistForm } from "@/components/waitlist-form";
import { Reveal } from "@/components/ui/reveal";

export function CtaStrip() {
  return (
    <Reveal>
      <section className="py-24 px-5 sm:px-6">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
          <h2
            className="text-[clamp(1.8rem,4.5vw,3rem)] font-semibold text-[#ededed] leading-tight text-balance"
            style={{ letterSpacing: "-0.035em" }}
          >
            {siteConfig.cta.headlineStart}
            <span className="text-[#444]">{siteConfig.cta.headlineEmphasis}</span>
          </h2>
          <p className="text-[14px] sm:text-[15px] text-[#666] max-w-md text-balance">
            {siteConfig.cta.subtext}
          </p>
          <div className="w-full flex justify-center" id="waitlist-bottom">
            <WaitlistForm />
          </div>
        </div>
      </section>
    </Reveal>
  );
}
