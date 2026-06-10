"use client"

import * as React from "react"
import { ArrowRight } from "lucide-react"

import Link from "next/link"

import { cn } from "@/lib/utils"
import { JashomMark } from "@/components/brand/jashom-mark"

/** A provider chip on the board — squircle, theme-aware, bare monochrome logo. */
function Node({
  label,
  className,
  children,
}: {
  label: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      aria-label={label}
      className={cn(
        "pointer-events-auto absolute flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[28%]",
        "border border-foreground/15 bg-foreground/[0.05] backdrop-blur-md",
        "shadow-[0_8px_30px_rgba(0,0,0,0.25)] sm:size-14",
        className,
      )}
    >
      {children}
    </div>
  )
}

/** Bare logo, rendered as a theme-aware monochrome glyph (no chip backing). */
function Logo({ src, alt }: { src: string; alt: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className="size-6 object-contain opacity-85 brightness-0 dark:invert sm:size-7"
      loading="lazy"
      decoding="async"
    />
  )
}

/* Traces in the 1000×400 viewBox. preserveAspectRatio="none" maps each unit
   linearly to the container box, so node `left/top` percentages equal
   anchorX/10 and anchorY/4 — PCB legs land dead-on the chips. Every leg is
   drawn center → node so pulses travel outward. */
const LEGS = [
  // left flank
  { d: "M458 188 H300 Q280 188 280 168 V116 Q280 96 260 96 H130", dur: "2.6s", begin: "0s" }, // NVIDIA
  { d: "M458 200 H60", dur: "2.2s", begin: "-0.9s" }, // AWS
  { d: "M458 212 H300 Q280 212 280 232 V284 Q280 304 260 304 H130", dur: "3s", begin: "-0.4s" }, // Google
  // right flank
  { d: "M542 188 H700 Q720 188 720 168 V116 Q720 96 740 96 H870", dur: "2.8s", begin: "-1.2s" }, // Claude
  { d: "M542 200 H940", dur: "2.4s", begin: "-0.2s" }, // Anthropic
  { d: "M542 212 H700 Q720 212 720 232 V284 Q720 304 740 304 H870", dur: "3.2s", begin: "-0.7s" }, // Mistral
]

function CircuitHero() {
  return (
    <section className="pointer-events-none relative z-10 mx-auto flex min-h-svh max-w-7xl flex-col items-center px-6 pt-36 sm:px-10">
      {/* ── Copy block ── */}
      <div className="pointer-events-auto flex max-w-xl flex-col items-center text-center">
        <h1 className="text-balance text-[30px] font-medium leading-[105%] tracking-[-0.03em] sm:text-[42px] lg:text-[48px]">
          Inference at the Edge
        </h1>

        <p className="mt-4 max-w-lg text-balance text-[13px] leading-[150%] text-foreground/50 sm:text-sm">
          Boost your AI application&apos;s speed and efficiency globally by
          bringing GPU inference closer to your users. CUDA-level optimization
          and cost-efficiency for a best-in-class inference experience.
        </p>

        <div className="mt-6 flex items-center gap-3">
          <Link
            href="/contact"
            className="jashom-focus inline-flex items-center gap-1.5 border border-foreground bg-foreground text-background px-6 py-3 text-[14px] font-semibold tracking-[-0.02em] transition-all hover:bg-foreground/90 active:translate-y-px"
          >
            Get started
            <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/contact"
            className="jashom-focus inline-flex items-center gap-1.5 border border-foreground/30 bg-transparent text-foreground px-6 py-3 text-[14px] font-semibold tracking-[-0.02em] transition-all hover:border-foreground/80 hover:bg-foreground/[0.04] active:translate-y-px"
          >
            Book a demo
          </Link>
        </div>
      </div>

      {/* ── Circuit board (full viewport width) ── */}
      <div className="pointer-events-none relative mx-[calc(50%-50vw)] mt-12 h-[280px] w-screen max-w-none sm:mt-16 sm:h-[340px]">
        {/* PCB traces. Accent is theme-aware: deep indigo (#1A1953) on light,
            blue (#8CABFF) on dark. Base traces ride on currentColor. */}
        <svg
          aria-hidden="true"
          className="absolute inset-0 size-full text-foreground [--trace:#9f9f9f]"
          viewBox="0 0 1000 400"
          fill="none"
          preserveAspectRatio="none"
        >
          {/* Static copper (faint). */}
          <g
            stroke="currentColor"
            strokeOpacity="0.18"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          >
            {LEGS.map((leg, i) => (
              <path key={i} d={leg.d} vectorEffect="non-scaling-stroke" />
            ))}
          </g>

          {/* Data pulses flowing outward from the chip. */}
          <g
            stroke="var(--trace)"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          >
            {LEGS.map((leg, i) => (
              <path
                key={i}
                d={leg.d}
                pathLength={100}
                strokeDasharray="14 86"
                vectorEffect="non-scaling-stroke"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  from="0"
                  to="-100"
                  dur={leg.dur}
                  begin={leg.begin}
                  repeatCount="indefinite"
                />
              </path>
            ))}
          </g>
        </svg>

        {/* Center Jashom chip — connected to every platform. */}
        <div className="absolute left-1/2 top-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[28%] border border-foreground/15 bg-foreground/[0.06] backdrop-blur-md shadow-[0_0_70px_-12px_rgba(140,171,255,0.55)] sm:size-24">
          <JashomMark className="h-8 w-auto opacity-90 brightness-0 dark:invert sm:h-9" />
        </div>

        {/* Left flank — GPU / cloud providers. */}
        <Node label="NVIDIA" className="left-[13%] top-[24%]">
          <Logo src="/logos/nvidia.svg" alt="NVIDIA" />
        </Node>
        <Node label="AWS" className="left-[6%] top-1/2">
          <Logo src="/logos/aws-new.png" alt="AWS" />
        </Node>
        <Node label="Google Cloud" className="left-[13%] top-[76%]">
          <Logo src="/logos/google-cloud.png" alt="Google Cloud" />
        </Node>

        {/* Right flank — LLM providers. */}
        <Node label="Claude" className="left-[87%] top-[24%]">
          <Logo src="/logos/claude.svg" alt="Claude" />
        </Node>
        <Node label="Anthropic" className="left-[94%] top-1/2">
          <Logo src="/logos/anthropic.svg" alt="Anthropic" />
        </Node>
        <Node label="Mistral AI" className="left-[87%] top-[76%]">
          <Logo src="/logos/mistral.svg" alt="Mistral AI" />
        </Node>
      </div>
    </section>
  )
}

export { CircuitHero }
