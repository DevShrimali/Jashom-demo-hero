"use client"

import * as React from "react"
import dynamic from "next/dynamic"
import { motion, useScroll, useTransform } from "motion/react"

import { LogoLoader } from "@/components/logo-loader"
import { SiteNavbar } from "@/components/site-navbar"
import { BackdropFrame } from "@/components/backdrop-frame"
import { CircuitHero } from "@/components/circuit-hero"
import { EdgeInference } from "@/components/edge-inference"

const LightRays = dynamic(() => import("@/components/reactbits/light-rays"), { ssr: false })

export default function Page() {
  const [loading, setLoading] = React.useState(true)
  const stackRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (!loading) return
    const timer = window.setTimeout(() => setLoading(false), 2400)
    return () => window.clearTimeout(timer)
  }, [loading])

  // Drive the hero's recede-into-the-stack as the next panel slides over it.
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end start"],
  })
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.92])
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.35])
  const heroFilter = useTransform(
    scrollYProgress,
    [0, 1],
    ["blur(0px)", "blur(6px)"],
  )

  return (
    <>
      <LogoLoader show={loading} />

      <main className="relative bg-background text-foreground">
        <SiteNavbar />

        {/* ── Stack: hero pins, the next panel slides up over it. ── */}
        <div ref={stackRef} className="relative">
          {/* Hero panel — sticky, recedes as the stack scrolls. */}
          <motion.section
            style={{ scale: heroScale, opacity: heroOpacity, filter: heroFilter }}
            className="sticky top-0 min-h-svh overflow-hidden"
          >
            {/* Side rays — blue glow raking in from the top-right corner. */}
            <div className="pointer-events-none absolute inset-0 z-0">
              <LightRays
                raysOrigin="top-right"
                raysColor="#8CABFF"
                raysSpeed={1.1}
                lightSpread={0.9}
                rayLength={2.4}
                fadeDistance={2.6}
                saturation={1}
                followMouse
                mouseInfluence={0.08}
                noiseAmount={0.06}
                distortion={0.04}
                className="opacity-80"
              />
            </div>

            <BackdropFrame className="z-[1]" />

            <CircuitHero />
          </motion.section>

          {/* Edge-inference panel — opaque, rounded top, slides over the hero. */}
          <section className="relative z-10 -mt-10 rounded-t-[2.5rem] border-t border-foreground/10 bg-background shadow-[0_-30px_60px_-20px_rgba(0,0,0,0.6)]">
            <EdgeInference />
          </section>
        </div>
      </main>
    </>
  )
}
