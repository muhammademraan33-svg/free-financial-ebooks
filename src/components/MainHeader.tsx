"use client";

import Link from "next/link";
import { useState } from "react";
import { site } from "@/content/site";
import { CloseIcon, MenuIcon, UserIcon } from "./icons";
import { Logo } from "./Logo";

export function MainHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-navy text-white">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:h-16 sm:px-6 lg:px-8">
        <Logo />

        <nav
          className="hidden items-center gap-6 lg:flex"
          aria-label="Main navigation"
        >
          {site.nav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-white/90 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href={site.clientPortal.href}
            className="hidden items-center gap-1.5 rounded-md bg-gold px-3 py-2 text-xs font-semibold text-navy transition-colors hover:bg-gold-hover sm:inline-flex sm:px-4 sm:text-sm"
          >
            <UserIcon className="h-4 w-4" />
            {site.clientPortal.label}
          </Link>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-white lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          className="border-t border-white/10 bg-navy-light px-4 py-4 lg:hidden"
          aria-label="Mobile navigation"
        >
          <ul className="flex flex-col gap-1">
            {site.nav.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="block rounded-md px-3 py-2.5 text-sm font-medium text-white/90 hover:bg-white/10"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="mt-2 border-t border-white/10 pt-3">
              <Link
                href={site.clientPortal.href}
                className="flex items-center justify-center gap-2 rounded-md bg-gold px-4 py-2.5 text-sm font-semibold text-navy"
                onClick={() => setMenuOpen(false)}
              >
                <UserIcon className="h-4 w-4" />
                {site.clientPortal.label}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
