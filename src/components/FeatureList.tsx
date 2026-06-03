import { site } from "@/content/site";
import { BookIcon, ChartIcon, ShieldCheckIcon } from "./icons";

const featureIcons = {
  insights: ChartIcon,
  resources: BookIcon,
  privacy: ShieldCheckIcon,
} as const;

function FeatureIcon({ id }: { id: keyof typeof featureIcons }) {
  const Icon = featureIcons[id];
  return (
    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy text-white sm:h-12 sm:w-12">
      <Icon className="h-5 w-5 sm:h-[22px] sm:w-[22px]" />
    </span>
  );
}

export function FeatureListDesktop() {
  return (
    <ul className="mt-8 space-y-6">
      {site.hero.features.map((feature) => (
        <li key={feature.id} className="flex gap-4">
          <FeatureIcon id={feature.id as keyof typeof featureIcons} />
          <div>
            <h3 className="text-sm font-semibold text-navy sm:text-base">{feature.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">{feature.description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function FeatureListMobile() {
  return (
    <ul className="mt-8 grid grid-cols-3 gap-2 border-t border-border/80 pt-8">
      {site.hero.features.map((feature) => (
        <li key={feature.id} className="flex flex-col items-center text-center">
          <FeatureIcon id={feature.id as keyof typeof featureIcons} />
          <p className="mt-2 text-[11px] font-semibold leading-tight text-navy sm:text-xs">
            {feature.mobileLabel}
          </p>
        </li>
      ))}
    </ul>
  );
}
