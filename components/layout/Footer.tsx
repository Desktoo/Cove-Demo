import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { CAFE_INFO } from "@/data/cafe";
import { CoveLogo } from "@/components/ui/CoveLogo";
import { InstagramIcon } from "@/components/ui/InstagramIcon";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface/60 pb-28 pt-14 md:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
              {CAFE_INFO.location.short} · {CAFE_INFO.dietary}
            </p>
            <div className="mt-3 flex items-center gap-3.5">
              <CoveLogo className="h-12 w-12 sm:h-14 sm:w-14" />
              <h2 className="font-serif text-5xl tracking-tight text-ink sm:text-7xl">
                {CAFE_INFO.name}
              </h2>
            </div>
            <p className="mt-3 max-w-xs text-sm text-ink-muted">
              {CAFE_INFO.tagline}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-10">
            <div className="space-y-1.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                Hours & Spot
              </p>
              <p className="text-sm font-medium text-ink">
                Daily · {CAFE_INFO.hours.daily}
              </p>
              <p className="max-w-[230px] text-xs leading-relaxed text-ink-muted">
                Plot 5, Near Chetan Enclave Ph. 1, Kala Kuan, Alwar
              </p>
              <Link
                href="/menu"
                className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-accent hover:underline"
              >
                <span>Open Full Menu</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="flex flex-col gap-2.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                Connect
              </p>
              <a
                href={CAFE_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-accent transition-colors"
              >
                <InstagramIcon className="h-4 w-4 text-accent" />
                <span>{CAFE_INFO.handle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
              </a>
              <a
                href={CAFE_INFO.contact.phoneHref}
                className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-accent transition-colors"
              >
                <Phone className="h-4 w-4 text-accent" />
                <span>{CAFE_INFO.contact.phoneDisplay}</span>
              </a>
              <a
                href={CAFE_INFO.location.googleMapsDirectionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-accent transition-colors"
              >
                <MapPin className="h-4 w-4 text-accent" />
                <span>Open in Maps</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-2 border-t border-line pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>
            Demo landing concept crafted for {CAFE_INFO.displayName} (
            {CAFE_INFO.handle}).
          </p>
          <p className="font-mono text-[11px]">
            {CAFE_INFO.location.coords.label}
          </p>
        </div>
      </div>
    </footer>
  );
}
