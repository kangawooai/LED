"use client";

import { BookACallForm } from "@/components/book-a-call-form";
import { Snowfall } from "@/components/christmas-promo";
import { Button } from "@/components/ui/button";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import Reviews from "@/sections/reviews";
import Cta from "@/sections/cta";
import {
  IconCheck,
  IconChristmasTree,
  IconCoinPound,
  IconGift,
  IconTrendingUp,
} from "@tabler/icons-react";
import Link from "next/link";

const steps = [
  {
    icon: IconCoinPound,
    tag: "Step 1",
    title: "Choose Your Spend",
    description:
      "Pick the monthly lead budget that suits your business. We'll talk you through what it can deliver for your trade.",
  },
  {
    icon: IconGift,
    tag: "Step 2",
    title: "We Add Extra Credit",
    description:
      "We top up your lead credit as our Christmas gift to you. The more you spend, the more we give, up to 25% extra.",
  },
  {
    icon: IconTrendingUp,
    tag: "Step 3",
    title: "More Leads in the New Year",
    description:
      "Your extra credit goes straight into more enquiries, so you start the new year with a fuller diary.",
  },
];

const included = [
  "Exclusive leads, never shared or resold",
  "No commission on your jobs, ever",
  "Most clients see their first leads within 24 hours",
];

/** The ascending bars that illustrate "the more you spend, the more we give". */
const BARS = [28, 46, 64, 82, 100];

const Christmas = () => {
  const { ref: stepsRef, visible: stepsVisible } = useScrollReveal(0.15);
  const { ref: formRef, visible: formVisible } = useScrollReveal(0.15);

  return (
    <div>
      {/* Hero */}
      <section className="relative pt-36 md:pt-44 pb-12 md:pb-20 overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 right-0 size-[36rem] rounded-full bg-red-600/20 blur-[120px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute top-40 -left-40 size-[28rem] rounded-full bg-primary/15 blur-[120px]"
        />
        <Snowfall />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-20 2xl:px-0 grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <p className="hero-animate text-sm uppercase tracking-widest text-primary font-semibold">
                Special Christmas Offer
              </p>
              <span
                className="hero-animate -rotate-3 inline-flex items-center gap-1 rounded-sm bg-red-600 px-2.5 py-0.5 text-sm font-extrabold uppercase tracking-wide text-white"
                style={{ animationDelay: "0.05s" }}
              >
                <IconChristmasTree aria-hidden className="size-4" />
                Festive
              </span>
            </div>

            <h1
              className="hero-animate mt-4 text-4xl md:text-6xl lg:text-7xl tracking-tight font-bold leading-[1.05]"
              style={{ animationDelay: "0.1s" }}
            >
              Up to <span className="text-primary">25%</span> Extra{" "}
              <span className="text-red-500">Lead Credit</span>
            </h1>

            <p
              className="hero-animate mt-5 text-lg md:text-xl uppercase tracking-[0.2em] text-foreground/80"
              style={{ animationDelay: "0.2s" }}
            >
              The More You Spend. The More We Give.
            </p>

            <p
              className="hero-animate mt-4 max-w-2xl text-foreground/70 text-sm lg:text-base"
              style={{ animationDelay: "0.25s" }}
            >
              This Christmas we&apos;re topping up your lead credit. The more
              you put into your campaign, the more extra credit we add, up to
              25% on top, so every pound works harder going into the new year.
            </p>

            <div
              className="hero-animate mt-8 flex flex-col sm:flex-row sm:items-center gap-3"
              style={{ animationDelay: "0.3s" }}
            >
              <Link href="#claim">
                <Button size="lg">Claim the Offer</Button>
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

          {/* Spend more, get more */}
          <div
            className="hero-animate relative rounded-md border border-red-500/30 bg-white/5 backdrop-blur-md p-6 md:p-8"
            style={{ animationDelay: "0.35s" }}
          >
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-widest text-foreground/60 font-semibold">
                Your extra credit
              </p>
              <IconGift aria-hidden className="size-5 text-red-500" />
            </div>
            <div
              className="mt-6 flex h-44 items-end gap-3"
              role="img"
              aria-label="Extra lead credit grows as your spend grows, up to 25%"
            >
              {BARS.map((height, i) => {
                const last = i === BARS.length - 1;
                return (
                  <div
                    key={height}
                    className={`relative flex-1 rounded-t-sm ${
                      last
                        ? "bg-gradient-to-t from-red-700 to-red-500"
                        : i % 2 === 0
                          ? "bg-primary/70"
                          : "bg-primary/40"
                    }`}
                    style={{ height: `${height}%` }}
                  >
                    {last && (
                      <span className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-lg font-extrabold text-red-500">
                        25%
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="mt-3 flex justify-between text-xs uppercase tracking-widest text-foreground/60">
              <span>Spend</span>
              <span>More credit &rarr;</span>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section ref={stepsRef} className="pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-20 2xl:px-0">
          <p
            className={`scroll-fade-in${stepsVisible ? " visible" : ""} text-sm uppercase tracking-widest text-primary font-semibold text-center`}
          >
            How It Works
          </p>
          <h2
            className={`scroll-fade-in${stepsVisible ? " visible" : ""} text-4xl md:text-5xl tracking-tight text-foreground text-center mt-3`}
            style={{ transitionDelay: "0.1s" }}
          >
            Your Christmas <span className="text-red-500">Gift</span> to Your
            Business
          </h2>

          <div className="grid md:grid-cols-3 gap-4 mt-8 md:mt-12">
            {steps.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`scroll-fade-in${stepsVisible ? " visible" : ""} bg-white/5 backdrop-blur-md border border-white/10 rounded-md px-6 py-6 lg:px-8 lg:py-8`}
                  style={{ transitionDelay: `${0.2 + index * 0.1}s` }}
                >
                  <div
                    className={`size-12 rounded-md flex items-center justify-center mb-5 ${
                      index === 1 ? "bg-red-600" : "bg-primary"
                    }`}
                  >
                    <Icon className="size-6 text-white" />
                  </div>
                  <h3 className="text-xl md:text-2xl tracking-tight font-bold uppercase leading-tight">
                    <span className="block text-primary text-base md:text-lg">
                      {item.tag}
                    </span>
                    {item.title}
                  </h3>
                  <p className="text-foreground/70 mt-3 text-sm lg:text-[15px]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Claim form */}
      <section id="claim" ref={formRef} className="py-20 scroll-mt-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-20 2xl:px-0">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className={`scroll-fade-in${formVisible ? " visible" : ""}`}>
              <p className="text-sm uppercase tracking-widest text-primary font-semibold">
                Claim Your Extra Credit
              </p>
              <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl tracking-tight">
                More <span className="text-primary">Leads.</span> More{" "}
                <span className="text-primary">Customers.</span> More{" "}
                <span className="text-red-500">Christmas Cheer.</span>
              </h2>
              <p className="mt-4 max-w-xl text-foreground/70 text-sm lg:text-base">
                Leave your details and we&apos;ll call you back to show you how
                many leads we can deliver for your trade, and how much extra
                credit your budget qualifies for.
              </p>

              <ul className="mt-8 space-y-4">
                {included.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="size-6 shrink-0 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                      <IconCheck className="size-3.5 text-primary" />
                    </span>
                    <span className="text-foreground/80 text-sm lg:text-base">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={`scroll-fade-in${formVisible ? " visible" : ""}`}
              style={{ transitionDelay: "0.15s" }}
            >
              <BookACallForm defaultUtm={{ utm_campaign: "christmas" }} />
            </div>
          </div>
        </div>
      </section>

      <Reviews />

      <Cta />
    </div>
  );
};

export default Christmas;
