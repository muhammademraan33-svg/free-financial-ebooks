import { site } from "@/content/site";
import { AustraliaIcon, ShieldCheckIcon, StarIcon, UsersIcon } from "./icons";

const trustIcons = {
  audience: UsersIcon,
  experience: ShieldCheckIcon,
  satisfaction: StarIcon,
  reach: AustraliaIcon,
} as const;

export function TrustBar() {
  return (
    <section className="border-t border-border/50 bg-trust-bg px-4 py-10 sm:px-6 sm:py-12">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-6">
        {site.trust.map((item) => {
          const Icon = trustIcons[item.id as keyof typeof trustIcons];
          return (
            <div
              key={item.id}
              className="flex flex-col items-center text-center lg:px-2"
            >
              <Icon className="mb-3 h-9 w-9 text-navy/70 sm:h-10 sm:w-10" />
              <p className="font-display text-lg font-semibold text-navy sm:text-xl">
                {item.stat}
              </p>
              <p className="mt-1 max-w-[11rem] text-xs leading-snug text-muted sm:text-sm">
                {item.label}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
