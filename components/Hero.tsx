"use client";

import dynamic from "next/dynamic";
import { ArrowDown } from "lucide-react";
import Button from "./Button";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), { ssr: false });

const HEADLINE_LINES = ["Spaces", "that feel", "inevitable."];

export default function Hero() {
  return (
    <section
      className="relative flex flex-col overflow-hidden bg-bg [@media(min-aspect-ratio:1/1)]:min-h-dvh [@media(min-aspect-ratio:1/1)]:justify-center"
      aria-labelledby="hero-heading"
    >
      {/* Hairline border bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-ink-line" />

      <div className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 pt-28 pb-16 md:pt-32 md:pb-28">
        <div className="flex flex-col md:flex-row md:items-center md:gap-12 lg:gap-20">
          {/* ── Text side ─────────────────────────────────────── */}
          <div className="flex-1 md:max-w-[55%]">
            {/* Eyebrow */}
            <p className="text-xs font-body font-normal tracking-[0.3em] uppercase text-ink-muted mb-6 md:mb-10">
              Interior Design Studio&nbsp;·&nbsp;Ahmedabad, India
            </p>

            {/* Headline */}
            <h1
              id="hero-heading"
              className="font-display font-normal leading-[0.92] tracking-[-0.02em]"
              style={{ fontSize: "clamp(2.8rem, 9.5vw, 8.5rem)" }}
            >
              {HEADLINE_LINES.map((line, i) => (
                <span key={line} className={`block ${i === 2 ? "text-accent" : "text-ink"}`}>
                  {line}
                </span>
              ))}
            </h1>

            {/* Subhead */}
            <p className="mt-6 md:mt-8 text-base md:text-lg font-body font-normal text-ink-muted leading-relaxed max-w-md">
              Bespoke interiors for those who know the difference between
              beautiful and right.
            </p>

            {/* CTAs */}
            <div className="mt-8 md:mt-12 flex flex-wrap items-center gap-4 sm:gap-8">
              <Button href="#work" variant="dark" showArrow>
                View Our Work
              </Button>
              <Button href="#contact" variant="link" className="text-ink-muted">
                Book a Consult
              </Button>
            </div>
          </div>

          {/* ── 3D Canvas side (desktop only) ─────────────────── */}
          <div
            className="hidden md:flex flex-1 items-center justify-center"
            style={{ height: "520px" }}
            aria-hidden="true"
          >
            <div className="w-full h-full">
              <HeroCanvas />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="text-[10px] font-body font-normal tracking-[0.3em] uppercase text-ink-muted">
          Scroll
        </span>
        <ArrowDown size={14} strokeWidth={1.5} className="text-ink-muted" />
      </div>
    </section>
  );
}
