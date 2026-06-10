"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowRight, Sun, Moon, ChevronDown } from "lucide-react"
import { useTheme } from "next-themes"

import { cn } from "@/lib/utils"
import { JashomLogo } from "@/components/brand/jashom-logo"
import { Menu } from "@/components/animate-ui/icons/menu"

type DropdownItem = {
  label: string
  href: string
  description?: string
}

type NavLink = {
  label: string
  href: string
  items?: DropdownItem[]
}

const NAV_LINKS: NavLink[] = [
  {
    label: "Services",
    href: "/services",
    items: [
      { label: "Edge Inference", href: "/services", description: "Global low-latency GPU inference" },
      { label: "CUDA Optimization", href: "/services", description: "Bare-metal performance tuning" },
      { label: "API Deployment", href: "/services", description: "Robust enterprise integrations" },
      { label: "Custom Training", href: "/services", description: "Tailored deep learning models" },
    ]
  },
  { label: "Work", href: "/work" },
  {
    label: "About Us",
    href: "/about",
    items: [
      { label: "Our Story", href: "/about", description: "Who we are and what drives us" },
      { label: "Team", href: "/about", description: "Meet our engineers and researchers" },
      { label: "Careers", href: "/about", description: "Build the future of edge computing" },
    ]
  },
  { label: "Methodology", href: "/methodology" },
]

const CTA = { label: "Contact Us", href: "/contact" }

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="jashom-focus relative inline-flex size-8 items-center justify-center text-foreground/70 transition-colors duration-300 hover:bg-foreground/[0.06] hover:text-foreground"
    >
      <Sun className="size-4 rotate-0 scale-100 opacity-100 transition-all duration-300 dark:-rotate-90 dark:scale-0 dark:opacity-0" />
      <Moon className="absolute inset-0 m-auto size-4 rotate-90 scale-0 opacity-0 transition-all duration-300 dark:rotate-0 dark:scale-100 dark:opacity-100" />
    </button>
  )
}

function SiteNavbar() {
  const pathname = usePathname()
  const [open, setOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)
  const [activeDropdown, setActiveDropdown] = React.useState<string | null>(null)
  
  const [mobileServicesOpen, setMobileServicesOpen] = React.useState(false)
  const [mobileAboutOpen, setMobileAboutOpen] = React.useState(false)

  const panelRef = React.useRef<HTMLDivElement>(null)
  const triggerRef = React.useRef<HTMLButtonElement>(null)

  const menuId = React.useId()

  const isActive = React.useCallback(
    (href: string) => {
      if (href === "/") return pathname === "/"
      return pathname.startsWith(href)
    },
    [pathname],
  )

  React.useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8)
    }

    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Close on Escape and restore focus to the trigger.
  React.useEffect(() => {
    if (!open) return

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault()
        setOpen(false)
        triggerRef.current?.focus()
      }
    }

    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [open])

  // Close on outside click / tap.
  React.useEffect(() => {
    if (!open) return

    function onPointerDown(event: PointerEvent) {
      const target = event.target as Node
      if (
        panelRef.current?.contains(target) ||
        triggerRef.current?.contains(target)
      ) {
        return
      }
      setOpen(false)
    }

    document.addEventListener("pointerdown", onPointerDown)
    return () => document.removeEventListener("pointerdown", onPointerDown)
  }, [open])

  const scrolledAttr = scrolled ? "true" : "false"

  return (
    <header
      data-scrolled={scrolledAttr}
      className={cn(
        "fixed inset-x-0 top-0 z-50 w-full transition-all duration-300 pointer-events-auto border-b border-transparent",
        scrolled
          ? "border-foreground/10 bg-background/85 backdrop-blur-md py-3 shadow-sm"
          : "bg-transparent py-5"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-8">
        {/* Left: Logo */}
        <Link
          href="/"
          aria-label="Jashom Technologies — home"
          className="jashom-focus flex shrink-0 items-center"
        >
          <JashomLogo size="sm" />
        </Link>

        {/* Center: Navigation Links */}
        <nav className="hidden md:block">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((link, index) => {
              const active = isActive(link.href)
              const hasDropdown = !!link.items

              return (
                <React.Fragment key={link.label}>
                  {hasDropdown ? (
                    <li
                      className="relative py-2"
                      onMouseEnter={() => setActiveDropdown(link.label)}
                      onMouseLeave={() => setActiveDropdown(null)}
                    >
                      <button
                        type="button"
                        aria-expanded={activeDropdown === link.label}
                        className={cn(
                          "jashom-focus inline-flex items-center text-[13px] font-medium tracking-[-0.02em] transition-colors duration-200 py-1.5 relative",
                          active
                            ? "text-foreground"
                            : "text-foreground/70 hover:text-foreground",
                        )}
                      >
                        {link.label}
                        <ChevronDown className={cn("ml-1 size-3 text-foreground/50 transition-transform duration-200", {
                          "rotate-180": activeDropdown === link.label
                        })} />
                        {active && (
                          <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-foreground" />
                        )}
                      </button>

                      {/* Dropdown panel (no round stroke) */}
                      {activeDropdown === link.label && (
                        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-64 border border-foreground/10 bg-background/95 backdrop-blur-md shadow-xl p-2 flex flex-col gap-1 z-50">
                          {link.items?.map((item) => (
                            <Link
                              key={item.label}
                              href={item.href}
                              onClick={() => setActiveDropdown(null)}
                              className="flex flex-col gap-0.5 px-3 py-2 text-left hover:bg-foreground/[0.04] transition-colors"
                            >
                              <span className="text-[13px] font-semibold text-foreground">{item.label}</span>
                              {item.description && (
                                <span className="text-[11px] text-foreground/50">{item.description}</span>
                              )}
                            </Link>
                          ))}
                        </div>
                      )}
                    </li>
                  ) : (
                    <li>
                      <Link
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "jashom-focus inline-flex items-center text-[13px] font-medium tracking-[-0.02em] transition-colors duration-200 py-1.5 relative",
                          active
                            ? "text-foreground"
                            : "text-foreground/70 hover:text-foreground",
                        )}
                      >
                        {link.label}
                        {active && (
                          <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-foreground" />
                        )}
                      </Link>
                    </li>
                  )}
                </React.Fragment>
              )
            })}
          </ul>
        </nav>

        {/* Right: Theme Toggle + Contact Us */}
        <div className="hidden md:flex items-center gap-4">
          <ThemeToggle />
          <Link
            href={CTA.href}
            className="jashom-focus inline-flex shrink-0 items-center gap-1.5 border border-foreground/20 bg-foreground text-background px-4 py-2 text-[13px] font-semibold tracking-[-0.02em] transition-all hover:bg-foreground/90 active:translate-y-px"
          >
            {CTA.label}
            <ArrowRight className="size-4" />
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            ref={triggerRef}
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((value) => !value)}
            className="jashom-focus inline-flex size-10 items-center justify-center text-foreground transition-colors duration-200 hover:bg-foreground/[0.08]"
          >
            <Menu animate={open} size={22} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer (full-width border-t, no rounded stroke) */}
      {open && (
        <div
          id={menuId}
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="border-t border-foreground/10 bg-background/95 backdrop-blur-md absolute top-full left-0 w-full py-4 px-6 flex flex-col gap-2 shadow-xl md:hidden"
        >
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href)
              const hasDropdown = !!link.items

              if (hasDropdown) {
                const isOpen = link.label === "Services" ? mobileServicesOpen : mobileAboutOpen
                return (
                  <li key={link.label} className="flex flex-col border-b border-foreground/5 py-1">
                    <button
                      type="button"
                      onClick={() => {
                        if (link.label === "Services") setMobileServicesOpen(!mobileServicesOpen)
                        if (link.label === "About Us") setMobileAboutOpen(!mobileAboutOpen)
                      }}
                      className="flex items-center justify-between w-full text-[15px] font-medium tracking-[-0.02em] text-foreground/80 py-3"
                    >
                      <span>{link.label}</span>
                      <ChevronDown className={cn("size-4 transition-transform duration-200", {
                        "rotate-180": isOpen
                      })} />
                    </button>
                    {isOpen && (
                      <ul className="flex flex-col pl-4 border-l border-foreground/10 gap-3 mt-1 mb-3">
                        {link.items?.map((item) => (
                          <li key={item.label}>
                            <Link
                              href={item.href}
                              onClick={() => setOpen(false)}
                              className="flex flex-col py-1"
                            >
                              <span className="text-[14px] font-medium text-foreground">{item.label}</span>
                              {item.description && (
                                <span className="text-[11px] text-foreground/50">{item.description}</span>
                              )}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                )
              }

              return (
                <li key={link.label} className="border-b border-foreground/5 py-1">
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center text-[15px] font-medium tracking-[-0.02em] py-3",
                      active ? "text-foreground font-semibold" : "text-foreground/80"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            })}
            <li className="pt-4">
              <Link
                href={CTA.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-1.5 bg-foreground text-background py-3 text-[15px] font-semibold tracking-[-0.02em] transition-colors"
              >
                {CTA.label}
                <ArrowRight className="size-4" />
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}

export { SiteNavbar }

