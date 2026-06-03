"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { EnvelopeIcon, LockIcon, MailCheckIcon } from "./icons";

const inputClass =
  "w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-foreground outline-none transition-[border-color,box-shadow] placeholder:text-muted/50 focus:border-gold focus:ring-2 focus:ring-gold/25";

export function SignupForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const embedUrl = process.env.NEXT_PUBLIC_FORM_EMBED_URL;

  if (embedUrl) {
    return (
      <div className="rounded-2xl border border-border/80 bg-surface p-1 shadow-xl">
        <iframe
          title={site.form.title}
          src={embedUrl}
          className="min-h-[420px] w-full rounded-xl border-0 sm:min-h-[400px]"
        />
      </div>
    );
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const action = process.env.NEXT_PUBLIC_FORM_ACTION_URL;

    if (action) {
      try {
        const res = await fetch(action, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error("Failed");
      } catch {
        setStatus("idle");
        return;
      }
    } else {
      await new Promise((r) => setTimeout(r, 700));
    }
    setStatus("success");
    form.reset();
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-border/80 bg-surface px-6 py-10 text-center shadow-xl">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gold/20 text-gold-dark">
          <MailCheckIcon className="h-6 w-6" />
        </div>
        <p className="font-display text-xl font-semibold text-navy">You&apos;re all set!</p>
        <p className="mt-2 text-sm text-muted">
          Check your inbox for your free eBooks.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border/60 bg-surface px-5 py-6 shadow-xl sm:px-7 sm:py-8">
      <div className="mb-5 flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/25 text-gold-dark">
          <EnvelopeIcon className="h-5 w-5" />
        </div>
        <div>
          <h2 className="font-display text-xl font-semibold text-navy sm:text-[1.35rem]">
            {site.form.title}
          </h2>
          <p className="mt-0.5 text-sm leading-snug text-muted">{site.form.hint}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="firstName" className="sr-only">
              {site.form.firstName}
            </label>
            <input
              id="firstName"
              name="firstName"
              type="text"
              required
              autoComplete="given-name"
              placeholder={site.form.firstName}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="lastName" className="sr-only">
              {site.form.lastName}
            </label>
            <input
              id="lastName"
              name="lastName"
              type="text"
              required
              autoComplete="family-name"
              placeholder={site.form.lastName}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="email" className="sr-only">
            {site.form.email}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={site.form.email}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="interest" className="sr-only">
            {site.form.interestLabel}
          </label>
          <select
            id="interest"
            name="interest"
            required
            defaultValue=""
            className={`${inputClass} appearance-none bg-[length:1rem] bg-[right_0.75rem_center] bg-no-repeat pr-10 text-muted [&:valid]:text-foreground`}
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%235a6472'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")`,
            }}
          >
            {site.form.interestOptions.map((opt) => (
              <option key={opt.value || "default"} value={opt.value} disabled={!opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="flex w-full items-center justify-center gap-2 rounded-md bg-gold py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-gold-hover disabled:opacity-70 sm:text-base"
        >
          <MailCheckIcon className="h-5 w-5" />
          {status === "submitting" ? "Sending…" : site.form.cta}
        </button>
      </form>

      <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-muted">
        <LockIcon className="h-3.5 w-3.5 shrink-0 text-muted/80" />
        {site.form.security}
      </p>
    </div>
  );
}
