import { site } from "@/content/site";
import { GiftIcon } from "./icons";
import { FeatureListDesktop, FeatureListMobile } from "./FeatureList";
import { SignupForm } from "./SignupForm";

export function HeroSection() {
  return (
    <section className="bg-gradient-to-b from-hero-bg via-[#f4f6f8] to-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:grid lg:grid-cols-2 lg:items-start lg:gap-12 lg:py-16 xl:gap-16 xl:py-20">
        {/* Copy column */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-gold-dark sm:text-xs">
            <GiftIcon className="h-4 w-4 text-gold" />
            {site.hero.badge}
          </span>

          <h1 className="font-display mt-5 text-[1.75rem] font-semibold leading-[1.15] tracking-tight text-navy sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
            {site.hero.headlineLine1}
            <span className="mt-1 block text-gold">{site.hero.headlineLine2}</span>
          </h1>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
            {site.hero.subheadline}
          </p>

          <div className="hidden lg:block">
            <FeatureListDesktop />
          </div>
        </div>

        {/* Form column — first on mobile after headline block */}
        <div className="mt-8 lg:mt-0">
          <SignupForm />
          <div className="lg:hidden">
            <FeatureListMobile />
          </div>
        </div>
      </div>
    </section>
  );
}
