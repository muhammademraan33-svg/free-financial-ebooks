import Link from "next/link";
import { site } from "@/content/site";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href={site.siteUrl} className="flex items-center gap-2.5 sm:gap-3">
      <span
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded border border-white/30 bg-white/5 sm:h-10 sm:w-10"
        aria-hidden
      >
        <span className="font-display text-sm font-bold leading-none text-white sm:text-base">
          GP
        </span>
      </span>
      {!compact && (
        <span className="leading-tight text-white">
          <span className="block text-[9px] font-semibold tracking-[0.15em] text-white/90 sm:text-[10px] sm:tracking-[0.2em]">
            GROW · PROSPER
          </span>
          <span className="hidden text-[9px] font-medium tracking-wide text-white/75 sm:block">
            FINANCIAL SERVICES
          </span>
        </span>
      )}
    </Link>
  );
}
