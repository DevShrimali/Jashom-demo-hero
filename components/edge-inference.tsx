"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/** Capability pills that float in the right-hand panel. */
const CAPABILITIES = [
  { label: "Text generation", logo: "/logos/openai.svg" },
  { label: "Image generation", logo: "/logos/mistral.svg" },
  { label: "Speech recognition", logo: "/logos/anthropic.svg" },
  { label: "Vector search", logo: "/logos/nvidia.svg" },
  { label: "Image classification", logo: "/logos/google-cloud.png" },
  { label: "Realtime inference", logo: "/logos/claude.svg" },
] as const

/** Diagonal light streaks for the cinematic card. */
const METEORS = [
  { left: "18%", delay: "0s", dur: "3.4s", rot: "26deg" },
  { left: "38%", delay: "-1.2s", dur: "4.2s", rot: "26deg" },
  { left: "57%", delay: "-2.1s", dur: "3.8s", rot: "26deg" },
  { left: "74%", delay: "-0.6s", dur: "4.6s", rot: "26deg" },
  { left: "88%", delay: "-2.8s", dur: "3.2s", rot: "26deg" },
] as const

function Pill({
  label,
  logo,
  className,
  delay,
}: {
  label: string
  logo: string
  className?: string
  delay: string
}) {
  return (
    <div
      className={cn(
        "edge-badge inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-background/80 px-3 py-2 shadow-[0_8px_24px_rgba(0,0,0,0.18)] backdrop-blur-md [animation:badge-float_5s_ease-in-out_infinite]",
        className,
      )}
      style={{ animationDelay: delay }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={logo}
        alt=""
        className="size-4 shrink-0 object-contain"
        loading="lazy"
        decoding="async"
      />
      <span className="whitespace-nowrap text-xs font-medium text-foreground/80">
        {label}
      </span>
    </div>
  )
}

function EdgeInference() {
  return (
    <section className="relative mx-auto w-full max-w-7xl px-6 pb-28 pt-20 sm:px-10 sm:pt-28">
      {/* Heading */}
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-foreground/40">
          Inference at the edge
        </p>
        <h2 className="mt-4 text-balance text-[28px] font-medium leading-[110%] tracking-[-0.03em] sm:text-[40px]">
          Run AI faster and more efficiently, right where your users are
        </h2>
      </div>

      {/* Two-card layout */}
      <div className="mt-12 grid gap-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        {/* Cinematic card */}
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-foreground/10 bg-[#0b0b10] sm:aspect-auto sm:min-h-[420px]">
          {/* warm glow base */}
          <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_-10%,rgba(140,171,255,0.14),transparent_60%)]" />
          {/* meteors */}
          <div className="absolute inset-0 overflow-hidden">
            {METEORS.map((m, i) => (
              <span
                key={i}
                className="edge-meteor absolute top-0 h-40 w-px bg-gradient-to-b from-transparent via-[#9f9f9f] to-transparent [animation:meteor_var(--dur)_linear_infinite]"
                style={
                  {
                    left: m.left,
                    "--rot": m.rot,
                    "--dur": m.dur,
                    animationDelay: m.delay,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>
          {/* faint grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(110%_90%_at_50%_30%,black,transparent)]" />

          <div className="relative flex h-full flex-col justify-end p-7">
            <h3 className="max-w-[16ch] text-balance text-[22px] font-medium leading-[120%] tracking-[-0.02em] text-white">
              Try Jashom inference at the edge — speed up AI, cut latency.
            </h3>
          </div>
        </div>

        {/* Content card */}
        <div className="relative overflow-hidden rounded-3xl border border-foreground/10 bg-foreground/[0.03] p-7 sm:p-10">
          <h3 className="max-w-[26ch] text-balance text-[22px] font-medium leading-[130%] tracking-[-0.02em] sm:text-[26px]">
            Jashom inference at the edge reduces the latency of your model output
            and improves the performance of AI-enabled applications.
          </h3>
          <p className="mt-4 max-w-[46ch] text-sm leading-[160%] text-foreground/45">
            It&apos;s especially useful for AI apps that need immediate
            processing and minimal delay — like generative AI and real-time
            object detection, served from GPUs close to your users.
          </p>

          {/* Floating capability pills */}
          <div className="relative mt-9 flex flex-wrap items-center gap-3">
            {CAPABILITIES.map((c, i) => (
              <Pill
                key={c.label}
                label={c.label}
                logo={c.logo}
                delay={`${-i * 0.6}s`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export { EdgeInference }
