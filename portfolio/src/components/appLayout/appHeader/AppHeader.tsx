"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { navData, NAV_LINKS } from "@/data/Navigation.data";
import { isNavLinkActive } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { ChevronDown, ChevronRight } from "lucide-react";
import { useRef, useState, useCallback } from "react";

const CAPSULE =
  "bg-white backdrop-blur-2xl rounded-full border border-foreground/[0.08] shadow-[0_8px_40px_rgba(0,0,0,0.08)]";

const INDICATOR_SPRING = {
  type: "spring",
  stiffness: 300,
  damping: 30,
  mass: 0.6
} as const;

// Social platform SVG icons (brands not in lucide-react)
function SocialIcon({ name, className }: { name: string; className?: string }) {
  switch (name) {
    case "instagram":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
        </svg>
      );
    case "x":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.741l7.73-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
        </svg>
      );
    case "pinterest":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0Z" />
        </svg>
      );
    case "youtube":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
        </svg>
      );
    case "tiktok":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07Z" />
        </svg>
      );
    case "threads":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.583-1.313-.879-2.379-.883h-.005c-.816 0-1.515.228-2.079.677-.5.4-.898.976-1.168 1.698l-1.9-.701c.342-.935.863-1.72 1.548-2.333.84-.752 1.945-1.167 3.19-1.202h.012c1.57.006 2.834.496 3.754 1.455.898.936 1.397 2.273 1.483 3.974 1.113.667 1.956 1.558 2.498 2.643.853 1.729.868 4.202-.79 5.834-1.828 1.792-4.078 2.608-7.214 2.627Z" />
        </svg>
      );
    default:
      return null;
  }
}

// Renders the content for a given nav item's dropdown
function DropdownContent({ navOp }: { navOp: string }) {
  const item = navData.find((n) => n.navOp === navOp);
  if (!item?.subOp) return null;

  const { subOp, dropdownFooter } = item;
  const withIcon = subOp.filter((s) => s.subIcon);
  const plain = subOp.filter((s) => !s.subIcon);

  return (
    <div className="flex flex-col gap-1">
      {/* Items grid — fills width */}
      <div className={cn(
        "grid gap-1",
        withIcon.length > 0 && plain.length > 0
          ? "grid-cols-2"
          : "grid-cols-3"
      )}>
        {withIcon.map((s) => {
          const SubIcon = s.subIcon!;
          return (
            <Link
              key={s.subHeading}
              href={s.link ?? "#"}
              className="flex items-start gap-3 px-3 py-3.5 rounded-xl hover:bg-black/5 transition-colors group"
            >
              <span className="mt-0.5 shrink-0 text-muted-foreground group-hover:text-foreground transition-colors">
                <SubIcon className="size-5" />
              </span>
              <span className="flex flex-col min-w-0">
                <span className="text-sm font-semibold text-foreground">{s.subHeading}</span>
                {s.subText && (
                  <span className="text-xs text-muted-foreground leading-snug mt-0.5">{s.subText}</span>
                )}
              </span>
            </Link>
          );
        })}
        {plain.map((s) => (
          <Link
            key={s.subHeading}
            href={s.link ?? "#"}
            className="flex flex-col px-3 py-3 rounded-xl hover:bg-black/5 transition-colors"
          >
            <span className="text-sm font-medium text-foreground">{s.subHeading}</span>
            {s.subText && (
              <span className="text-xs text-muted-foreground leading-snug mt-0.5">{s.subText}</span>
            )}
          </Link>
        ))}
      </div>

      {dropdownFooter && (
        <>
          <div className="mx-2 h-px bg-black/8" />
          {dropdownFooter.type === "socials" ? (
            <div className="flex items-center gap-3 px-3 py-3">
              <span className="text-xs text-muted-foreground font-medium whitespace-nowrap">{dropdownFooter.label}</span>
              <div className="flex items-center gap-3.5">
                {dropdownFooter.links.map((social) => (
                  <a
                    key={social.icon}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <SocialIcon name={social.icon} className="size-4.5" />
                  </a>
                ))}
              </div>
            </div>
          ) : (
            <Link
              href={dropdownFooter.href}
              className="flex items-center gap-2.5 px-3 py-3 rounded-xl hover:bg-black/5 transition-colors group"
            >
              <dropdownFooter.icon className="size-4 shrink-0 text-muted-foreground group-hover:text-foreground transition-colors" />
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors whitespace-nowrap">
                {dropdownFooter.label}
                <ChevronRight className="inline-block ml-1.5 size-5 align-middle" />
              </span>
            </Link>
          )}
        </>
      )}
    </div>
  );
}

export function AppHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const isSignInPage = pathname === "/sign-in";

  // The nav item whose dropdown is currently visible
  const [activeNav, setActiveNav] = useState<string | null>(null);
  // Track whether mouse is inside the nav bar or the dropdown panel
  const navAreaRef = useRef<HTMLDivElement>(null);
  const navPillRef = useRef<HTMLElement>(null);
  const [dropdownWidth, setDropdownWidth] = useState<number | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openDropdown = useCallback((navOp: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (navPillRef.current) {
      setDropdownWidth(navPillRef.current.getBoundingClientRect().width);
    }
    setActiveNav(navOp);
  }, []);

  const scheduleClose = useCallback(() => {
    closeTimer.current = setTimeout(() => setActiveNav(null), 80);
  }, []);

  const cancelClose = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);

  const activeItem = navData.find((n) => n.navOp === activeNav);
  const hasDropdown = !!activeItem?.subOp;

  return (
    <>
      {/* Top Header */}
      <header className="fixed top-0 right-0 left-0 z-50 w-full bg-white/60 backdrop-blur-xl backdrop-saturate-150">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/TechBinary.png"
              alt="TechBinaryz"
              width={200}
              height={200}
              className="w-28 h-7 md:w-40 md:h-10 object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <div
            ref={navAreaRef}
            className="hidden lg:flex flex-col items-center relative z-50"
            onMouseLeave={scheduleClose}
            onMouseEnter={cancelClose}
          >
            {/* Nav pill */}
            <nav ref={navPillRef} className="flex items-center justify-center gap-1 px-1.5 py-1.5">
              {navData.map(({ navOp, icon: Icon, link, subOp }) => {
                const isActive = pathname === link;
                const isOpen = activeNav === navOp;
                return (
                  <div key={navOp} className="relative">
                    {subOp ? (
                      <button
                        type="button"
                        onMouseEnter={() => openDropdown(navOp)}
                        onClick={() => router.push(link ?? "#")}
                        className={cn(
                          "group flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-full border border-transparent transition-all duration-200 cursor-pointer select-none outline-none",
                          "hover:bg-white/10",
                          (isActive || isOpen) && "bg-white/10"
                        )}
                      >
                        {Icon && <Icon className="size-4 shrink-0" />}
                        {navOp}
                        <ChevronDown
                          className={cn(
                            "size-3.5 shrink-0 transition-transform duration-200",
                          )}
                        />
                      </button>
                    ) : (
                      <Link
                        href={link ?? "#"}
                        onMouseEnter={() => setActiveNav(null)}
                        className={cn(
                          "flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-full border border-transparent transition-all duration-200",
                          "hover:bg-white/10",
                          isActive && "bg-white/10"
                        )}
                      >
                        {Icon && <Icon className="size-4 shrink-0" />}
                        {navOp}
                      </Link>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Shared persistent dropdown panel.
                All panes are always rendered so the panel holds the size of the
                tallest one. We just fade the active pane in and hide the rest. */}
            <AnimatePresence>
              {activeNav && hasDropdown && (
                <motion.div
                  key="dropdown-panel"
                  initial={{ opacity: 0, y: -6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.97 }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                  className="absolute top-[calc(100%+4px)] rounded-2xl border border-black/8 bg-white/95 backdrop-blur-xl shadow-lg overflow-hidden"
                  style={{ width: dropdownWidth ? dropdownWidth - 48 : undefined }}
                >
                  {/* Size anchor: all panes stacked, only one visible at a time */}
                  <div className="relative">
                    {navData.filter((n) => n.subOp).map((n) => {
                      const isVisible = n.navOp === activeNav;
                      return (
                        <div
                          key={n.navOp}
                          aria-hidden={!isVisible}
                          className={cn(
                            "p-3 transition-opacity duration-100",
                            // All panes occupy space but only the active one is on top
                            isVisible
                              ? "relative opacity-100 pointer-events-auto"
                              : "absolute inset-0 opacity-0 pointer-events-none"
                          )}
                        >
                          <DropdownContent navOp={n.navOp} />
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sign In */}
          {!isSignInPage && (
            <div className="flex items-center gap-2 md:gap-4 lg:hidden">
              <Link
                href="/sign-in"
                className="px-5 py-2.5 text-xs md:text-sm bg-tertiary hover:bg-[#c0fdfb] hover:text-primary-brand text-white rounded-full font-medium transition-all shadow-sm"
              >
                Sign In
              </Link>
            </div>
          )}
          <div className="hidden lg:flex items-center gap-2 md:gap-4">
            <Link
              href="/sign-in"
              className="px-5 py-2.5 text-xs md:text-sm bg-tertiary hover:bg-[#c0fdfb] hover:text-primary-brand text-white rounded-full font-medium transition-all shadow-sm"
            >
              Sign In
            </Link>
          </div>
        </div>
      </header>

      {/* Bottom Mobile Navigation - Styled Capsule */}
      <nav
        aria-label="Sections"
        className="lg:hidden pointer-events-none fixed inset-x-0 bottom-0 z-40 pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] pb-[max(0.75rem,env(safe-area-inset-bottom))]"
      >
        <ul className={cn(CAPSULE, "pointer-events-auto mx-auto flex max-w-md p-1.5")}>
          {NAV_LINKS.map((link) => {
            const active = isNavLinkActive(link, pathname);
            const Icon = link.icon;
            return (
              <li key={link.href} className="flex-1">
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative flex h-14 flex-col items-center justify-center gap-1 rounded-full text-[11px] font-medium transition-all duration-300 ease-out",
                    "outline-hidden focus-visible:outline-solid focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground",
                    active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="tab-indicator"
                      transition={INDICATOR_SPRING}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-foreground/8"
                    />
                  )}
                  <Icon
                    className="relative size-5 transition-all duration-300 ease-out"
                    strokeWidth={active ? 2.25 : 1.75}
                    aria-hidden="true"
                  />
                  <span className="relative">{link.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}

export default AppHeader;
