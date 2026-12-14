"use client";

import { Button } from "@/components/ui/button";
import {
  IconArrowRight,
  IconGift,
  IconSnowflake,
} from "@tabler/icons-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

/** Turn the site-wide Christmas banner and pre-footer block on or off. */
export const CHRISTMAS_PROMO_ACTIVE = true;

export const OFFER_HREF = "/christmas";

/** Snowflake positions for the falling-snow layer: left %, size px, duration s, delay s. */
const FLAKES: [number, number, number, number][] = [
  [4, 10, 11, 0],
  [12, 6, 14, 3],
  [21, 12, 12, 6],
  [30, 7, 16, 1],
  [38, 9, 13, 8],
  [47, 6, 15, 4],
  [55, 11, 12, 2],
  [63, 7, 17, 7],
  [71, 10, 13, 5],
  [79, 6, 15, 9],
  [87, 12, 11, 3],
  [95, 8, 16, 6],
];

/** Decorative falling snow. Hidden from assistive tech and still for reduced motion. */
export function Snowfall({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {FLAKES.map(([left, size, duration, delay], i) => (
        <IconSnowflake
          key={i}
          className="snowflake text-white/40"
          style={{
            left: `${left}%`,
            width: size,
            height: size,
            animationDuration: `${duration}s`,
            animationDelay: `-${delay}s`,
          }}
        />
      ))}
    </div>
  );
}

/** Thin strip shown above the main navigation, inside the fixed header. */
export function ChristmasBanner() {
  if (!CHRISTMAS_PROMO_ACTIVE) return null;

  return (
    <Link
      href={OFFER_HREF}
      className="group relative flex h-9 items-center justify-center gap-2 overflow-hidden bg-gradient-to-r from-red-700 via-red-600 to-red-700 px-4 text-white text-xs sm:text-sm font-semibold tracking-wide"
    >
      <IconSnowflake
        aria-hidden
        className="hidden sm:block size-3.5 shrink-0 text-white/80"
      />
      <span className="hidden sm:inline rounded-sm bg-primary px-1.5 py-0.5 text-[10px] uppercase tracking-widest text-primary-foreground">
        Christmas Offer
      </span>
      <span className="sm:hidden uppercase">Christmas:</span>
      <span className="truncate">
        Up to 25% extra lead credit
        <span className="hidden md:inline">
          . The more you spend, the more we give
        </span>
      </span>
      <span className="flex items-center gap-1 underline-offset-2 group-hover:underline whitespace-nowrap">
        <span className="hidden sm:inline">Claim the offer</span>
        <IconArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

/** Spacer matching the banner height, so page content clears the taller fixed header. */
export function ChristmasBannerSpacer() {
  if (!CHRISTMAS_PROMO_ACTIVE) return null;
  return <div aria-hidden className="h-9" />;
}

/** Promo block shown above the footer on every page except the offer page itself. */
export function ChristmasCta() {
  const pathname = usePathname();
  if (!CHRISTMAS_PROMO_ACTIVE || pathname === OFFER_HREF) return null;

  return (
    <section className="w-full px-4 md:px-6 lg:px-20 2xl:px-0 pb-20">
      <div className="relative max-w-7xl mx-auto overflow-hidden rounded-md border border-red-500/30 bg-white/5 backdrop-blur-md px-6 py-10 md:px-12 md:py-14">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 -right-32 size-96 rounded-full bg-red-600/25 blur-[100px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 -left-32 size-96 rounded-full bg-primary/20 blur-[100px]"
        />
        <Snowfall />
        <div className="relative grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-center">
          <div>
            <div className="flex items-center gap-3">
              <p className="text-sm uppercase tracking-widest text-primary font-semibold">
                Special Christmas Offer
              </p>
              <span className="-rotate-3 inline-flex items-center gap-1 rounded-sm bg-red-600 px-2 py-0.5 text-xs font-extrabold uppercase text-white">
                <IconGift aria-hidden className="size-3.5" />
                Festive
              </span>
            </div>
            <h2 className="mt-4 text-4xl md:text-5xl tracking-tight font-bold leading-tight">
              Up to <span className="text-primary">25%</span> Extra Lead Credit
            </h2>
            <p className="mt-3 text-sm md:text-base uppercase tracking-[0.2em] text-foreground/80">
              The More You Spend. The More We Give.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
              <Link href={OFFER_HREF}>
                <Button size="lg">
                  Claim the Offer
                  <IconArrowRight className="size-4" />
                </Button>
              </Link>
              <span className="text-sm text-foreground/60">
                or call{" "}
                <a
                  href="tel:+443330424424"
                  className="text-primary hover:text-primary/80 font-medium"
                >
                  0333 0 424 424
                </a>
              </span>
            </div>
          </div>

          <div className="relative mx-auto flex size-48 md:size-56 items-center justify-center rounded-full border border-red-500/40 bg-gradient-to-br from-red-600 to-red-800 shadow-[0_0_60px_-10px] shadow-red-600/60">
            <div className="text-center text-white">
              <IconGift aria-hidden className="mx-auto size-8 md:size-10" />
              <p className="mt-1 text-xs uppercase tracking-widest text-white/80">
                Up to
              </p>
              <p className="text-5xl md:text-6xl font-extrabold leading-none tracking-tight">
                25%
              </p>
              <p className="mt-1 text-xs uppercase tracking-widest text-white/80">
                Extra credit
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
