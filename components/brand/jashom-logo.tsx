import { cn } from "@/lib/utils"
import { JashomMark } from "@/components/brand/jashom-mark"

type JashomLogoSize = "sm" | "md" | "lg"

/**
 * - `auto`  follows the theme (dark mark on light, light mark on dark).
 * - `light` always renders the light mark + white wordmark (for dark surfaces
 *   like the glass navbar, regardless of the active theme).
 * - `dark`  always renders the dark mark + near-black wordmark.
 */
type JashomLogoTone = "auto" | "light" | "dark"

type JashomLogoProps = React.ComponentProps<"div"> & {
  size?: JashomLogoSize
  tone?: JashomLogoTone
}

const toneStyles: Record<JashomLogoTone, { mark: string; text: string }> = {
  auto: { mark: "dark:invert", text: "text-foreground" },
  light: { mark: "invert", text: "text-white" },
  dark: { mark: "", text: "text-[#18181c]" },
}

const sizeStyles: Record<
  JashomLogoSize,
  { mark: string; text: string; gap: string }
> = {
  sm: { mark: "h-6", text: "text-lg", gap: "gap-2" },
  md: { mark: "h-8", text: "text-2xl", gap: "gap-2.5" },
  lg: { mark: "h-12", text: "text-4xl", gap: "gap-3" },
}

function JashomLogo({
  className,
  size = "md",
  tone = "auto",
  ...props
}: JashomLogoProps) {
  const styles = sizeStyles[size]
  const toneStyle = toneStyles[tone]

  return (
    <div
      className={cn("inline-flex items-center", styles.gap, className)}
      {...props}
    >
      <JashomMark className={cn("w-auto", styles.mark, toneStyle.mark)} />
      <span
        className={cn(
          "font-sans font-semibold tracking-tight",
          styles.text,
          toneStyle.text,
        )}
      >
        Jashom
      </span>
    </div>
  )
}

export { JashomLogo }
export type { JashomLogoSize, JashomLogoTone }
