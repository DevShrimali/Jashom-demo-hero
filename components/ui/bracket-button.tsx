import * as React from "react"
import Link from "next/link"

import { cn } from "@/lib/utils"

type BracketButtonVariant = "solid" | "outline"

type BaseProps = {
  variant?: BracketButtonVariant
  className?: string
  children: React.ReactNode
}

type BracketButtonProps = BaseProps &
  (
    | ({ href: string } & Omit<
        React.ComponentProps<typeof Link>,
        "href" | "className" | "children"
      >)
    | ({ href?: undefined } & Omit<
        React.ComponentProps<"button">,
        "className" | "children"
      >)
  )

const variantStyles: Record<BracketButtonVariant, string> = {
  // Rest: subtle dark fill so the flush brackets read. Hover: solid fill flip.
  solid:
    "bg-foreground/10 text-foreground hover:bg-foreground hover:text-background",
  outline:
    "border border-foreground/30 text-foreground hover:border-foreground/60 hover:bg-foreground/[0.06]",
}

// Per-corner placement + which two borders form the "L", with a staggered
// blink delay so the four brackets pulse like a targeting reticle. At rest the
// brackets sit flush on the button border; on hover they ease out by a hair.
// group-hover classes are written in full so Tailwind's JIT detects them.
const corners = [
  {
    pos: "left-0 top-0 border-l border-t rounded-tl-[3px]",
    hover: "group-hover:-translate-x-1 group-hover:-translate-y-1",
    delay: "0ms",
  },
  {
    pos: "right-0 top-0 border-r border-t rounded-tr-[3px]",
    hover: "group-hover:translate-x-1 group-hover:-translate-y-1",
    delay: "150ms",
  },
  {
    pos: "left-0 bottom-0 border-l border-b rounded-bl-[3px]",
    hover: "group-hover:-translate-x-1 group-hover:translate-y-1",
    delay: "450ms",
  },
  {
    pos: "right-0 bottom-0 border-r border-b rounded-br-[3px]",
    hover: "group-hover:translate-x-1 group-hover:translate-y-1",
    delay: "300ms",
  },
] as const

/**
 * Global framed button: a solid or outline button wrapped in four corner
 * brackets that blink and spread outward on hover. Theme-aware (uses
 * `--foreground` / `--background`), so it works on light and dark surfaces.
 *
 * Renders an `<a>` (via next/link) when `href` is set, otherwise a `<button>`.
 */
function BracketButton({
  variant = "solid",
  className,
  children,
  href,
  ...props
}: BracketButtonProps) {
  const control = cn(
    "inline-flex items-center justify-center gap-2 rounded-md px-6 py-2.5",
    "text-sm font-semibold tracking-tight",
    "transition-[opacity,background-color,border-color] duration-200",
    "outline-none focus-visible:ring-2 focus-visible:ring-foreground/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    variantStyles[variant],
  )

  return (
    <span className={cn("group relative inline-flex text-foreground", className)}>
      {href !== undefined ? (
        <Link
          href={href}
          className={control}
          {...(props as Omit<React.ComponentProps<typeof Link>, "href" | "className">)}
        >
          {children}
        </Link>
      ) : (
        <button
          className={control}
          {...(props as React.ComponentProps<"button">)}
        >
          {children}
        </button>
      )}

      {/* Four blinking corner brackets. */}
      {corners.map((corner, index) => (
        <span
          key={index}
          aria-hidden="true"
          style={{ animationDelay: corner.delay }}
          className={cn(
            "pointer-events-none absolute size-3 border-current",
            corner.pos,
            "transition-transform duration-300 ease-out",
            corner.hover,
            "motion-safe:animate-[bracket-blink_2.4s_ease-in-out_infinite]",
          )}
        />
      ))}
    </span>
  )
}

export { BracketButton }
export type { BracketButtonProps, BracketButtonVariant }
