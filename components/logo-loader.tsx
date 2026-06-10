"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { JashomMark } from "@/components/brand/jashom-mark"

type LogoLoaderProps = {
  /** Controls visibility. When flipped to false, the loader fades out then calls onDone. */
  show?: boolean
  /** Called after the fade-out transition completes. */
  onDone?: () => void
  /** Minimum time (ms) the loader stays up before auto-hiding when uncontrolled. */
  minDuration?: number
  className?: string
}

/** Duration of the fade/scale-out, kept in sync with the exit transition. */
const EXIT_DURATION = 500

/** Build choreography (ms). Total ≈ DRAW + FILL + span ≈ the 2s hold. */
const BUILD_WINDOW = 1900
const DRAW = 620
const FILL = 380

function LogoLoader({
  show: controlledShow,
  onDone,
  minDuration = 2000,
  className,
}: LogoLoaderProps) {
  const isControlled = controlledShow !== undefined

  const [internalShow, setInternalShow] = React.useState(true)
  const show = isControlled ? controlledShow : internalShow

  // Keep the node mounted through the exit transition, then unmount + fire onDone.
  const [mounted, setMounted] = React.useState(true)

  // Re-mount synchronously when shown again (render-phase adjustment — the
  // React-sanctioned alternative to setting state inside an effect).
  if (show && !mounted) {
    setMounted(true)
  }

  const markRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (isControlled) {
      return
    }

    const timer = window.setTimeout(() => {
      setInternalShow(false)
    }, minDuration)

    return () => {
      window.clearTimeout(timer)
    }
  }, [isControlled, minDuration])

  React.useEffect(() => {
    if (show) {
      return
    }

    const timer = window.setTimeout(() => {
      setMounted(false)
      onDone?.()
    }, EXIT_DURATION)

    return () => {
      window.clearTimeout(timer)
    }
  }, [show, onDone])

  // Build the sphere by drawing each vector path, sequenced bottom → top.
  React.useEffect(() => {
    if (!show) {
      return
    }

    const svg = markRef.current?.querySelector("svg")
    if (!svg) {
      return
    }

    const paths = Array.from(svg.querySelectorAll<SVGPathElement>("path"))
    if (paths.length === 0) {
      return
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches

    if (reduceMotion) {
      // No drawing — just present the finished logo.
      paths.forEach((path) => {
        path.style.fillOpacity = "1"
        path.style.stroke = "none"
      })
      return
    }

    // Order paths by the bottom edge of their bounding box (lowest first), so
    // the sphere crafts itself from the bottom vector up to the top.
    const ordered = paths
      .map((path) => {
        const box = path.getBBox()
        return { path, bottom: box.y + box.height }
      })
      .sort((a, b) => b.bottom - a.bottom)

    const count = ordered.length
    const span = Math.max(1, BUILD_WINDOW - DRAW - FILL)
    const animations: Animation[] = []

    ordered.forEach(({ path }, index) => {
      const length = path.getTotalLength()
      const fill = path.getAttribute("fill") ?? "currentColor"

      // Start state: an undrawn outline, no fill.
      path.style.stroke = fill
      path.style.strokeWidth = "2.5"
      path.style.fillOpacity = "0"
      path.style.strokeDasharray = `${length}`
      path.style.strokeDashoffset = `${length}`

      const delay = count > 1 ? (index / (count - 1)) * span : 0

      // 1) Draw the outline.
      animations.push(
        path.animate(
          [{ strokeDashoffset: length }, { strokeDashoffset: 0 }],
          { duration: DRAW, delay, easing: "ease-in-out", fill: "forwards" },
        ),
      )
      // 2) Flood the fill in as the outline completes.
      animations.push(
        path.animate(
          [{ fillOpacity: 0 }, { fillOpacity: 1 }],
          {
            duration: FILL,
            delay: delay + DRAW * 0.7,
            easing: "ease-out",
            fill: "forwards",
          },
        ),
      )
      // 3) Dissolve the construction stroke once the band is solid.
      animations.push(
        path.animate(
          [{ strokeOpacity: 1 }, { strokeOpacity: 0 }],
          {
            duration: FILL,
            delay: delay + DRAW,
            easing: "ease-out",
            fill: "forwards",
          },
        ),
      )
    })

    return () => {
      animations.forEach((animation) => animation.cancel())
    }
  }, [show])

  if (!mounted) {
    return null
  }

  return (
    <div
      role="status"
      aria-busy={show}
      aria-label="Loading Jashom"
      data-state={show ? "open" : "closed"}
      className={cn(
        "fixed inset-0 z-[100] grid place-items-center bg-background",
        "transition-[opacity,transform] duration-500 ease-out",
        show ? "opacity-100 scale-100" : "pointer-events-none opacity-0 scale-[0.98]",
        className,
      )}
    >
      <div ref={markRef} className="h-28 w-28">
        <JashomMark className="h-full w-full dark:invert" />
      </div>
      <span className="sr-only">Loading Jashom</span>
    </div>
  )
}

export { LogoLoader }
export type { LogoLoaderProps }
