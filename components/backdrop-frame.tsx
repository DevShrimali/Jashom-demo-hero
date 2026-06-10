import { cn } from "@/lib/utils"

type BackdropFrameProps = {
  className?: string
}

const CORNERS = [
  "left-0 top-0 -translate-x-1/2 -translate-y-1/2",
  "right-0 top-0 translate-x-1/2 -translate-y-1/2",
  "left-0 bottom-0 -translate-x-1/2 translate-y-1/2",
  "right-0 bottom-0 translate-x-1/2 translate-y-1/2",
] as const

/**
 * Technical blueprint frame drawn behind the page content: a thin inset
 * rectangle with ✕ registration marks at its four corners. Theme-aware — the
 * lines/marks derive from `--foreground` at low alpha, so they read as faint
 * dark lines in light mode and faint white lines in dark.
 */
function BackdropFrame({ className }: BackdropFrameProps) {
  return null
}

export { BackdropFrame }
