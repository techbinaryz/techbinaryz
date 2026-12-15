"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "motion/react";
import { navData, NAV_LINKS } from "@/data/Navigation.data";
import { isNavLinkActive } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import * as NavigationMenu from "@radix-ui/react-navigation-menu";

const CAPSULE =
  "bg-white backdrop-blur-2xl rounded-full border border-foreground/[0.08] shadow-[0_8px_40px_rgba(0,0,0,0.08)]";

const INDICATOR_SPRING = {
  type: "spring",
  stiffness: 300,
  damping: 30,
  mass: 0.6
} as const;

export function AppHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const isSignInPage = pathname === "/sign-in";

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
          <NavigationMenu.Root delayDuration={0} className="hidden lg:flex relative z-50">
            <NavigationMenu.List className="flex items-center gap-1 rounded-full border border-white/5 px-1.5 py-1.5 shadow-inner">
              {navData.map(({ navOp, icon: Icon, link, subOp }) => {
                const isActive = pathname === link;
                return (
                  <NavigationMenu.Item key={navOp} className="relative">
                    {subOp ? (
                      <>
                        <NavigationMenu.Trigger
                          onClick={() => router.push(link ?? "#")}
                          className={cn(
                            "group flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-full border border-transparent transition-all duration-300 cursor-pointer select-none outline-none",
                            "hover:bg-white/10 data-[state=open]:bg-white/10",
                            isActive && "bg-white/10"
                          )}
                        >
                          {Icon && <Icon className="size-4 shrink-0" />}
                          {navOp}
                          <ChevronDown className="size-3.5 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                        </NavigationMenu.Trigger>

                        <NavigationMenu.Content className="absolute top-[calc(100%+8px)] left-1/2 -translate-x-1/2 w-auto min-w-64 rounded-2xl border border-black/8 bg-white/95 backdrop-blur-xl shadow-xl p-2 origin-top transition-all duration-200 ease-out data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=open]:slide-in-from-top-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=closed]:slide-out-to-top-2">
                          {(() => {
                            const withIcon = subOp.filter(s => s.subIcon);
                            const plain = subOp.filter(s => !s.subIcon);
                            return (
                              <>
                                {withIcon.map((item) => {
                                  const SubIcon = item.subIcon!;
                                  return (
                                    <NavigationMenu.Link asChild key={item.subHeading}>
                                      <Link
                                        href={item.link ?? "#"}
                                        className="flex items-start gap-3 px-3 py-2.5 rounded-xl hover:bg-black/5 transition-colors group"
                                      >
                                        <span className="mt-0.5 shrink-0 text-muted-foreground group-hover:text-foreground transition-colors">
                                          <SubIcon className="size-5" />
                                        </span>
                                        <span className="flex flex-col min-w-0">
                                          <span className="text-sm font-semibold text-foreground whitespace-nowrap">{item.subHeading}</span>
                                          {item.subText && (
                                            <span className="text-xs text-muted-foreground leading-snug mt-0.5">{item.subText}</span>
                                          )}
                                        </span>
                                      </Link>
                                    </NavigationMenu.Link>
                                  );
                                })}
                                {withIcon.length > 0 && plain.length > 0 && (
                                  <div className="my-1.5 h-px bg-black/8 mx-2" />
                                )}
                                {plain.map((item) => (
                                  <NavigationMenu.Link asChild key={item.subHeading}>
                                    <Link
                                      href={item.link ?? "#"}
                                      className="flex flex-col px-3 py-2 rounded-xl hover:bg-black/5 transition-colors"
                                    >
                                      <span className="text-sm font-medium text-foreground whitespace-nowrap">{item.subHeading}</span>
                                      {item.subText && (
                                        <span className="text-xs text-muted-foreground leading-snug mt-0.5">{item.subText}</span>
                                      )}
                                    </Link>
                                  </NavigationMenu.Link>
                                ))}
                              </>
                            );
                          })()}
                        </NavigationMenu.Content>
                      </>
                    ) : (
                      <NavigationMenu.Link asChild>
                        <Link
                          href={link ?? "#"}
                          className={cn(
                            "flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-full border border-transparent transition-all duration-300",
                            "hover:bg-white/10",
                            isActive && "bg-white/10"
                          )}
                        >
                          {Icon && <Icon className="size-4 shrink-0" />}
                          {navOp}
                        </Link>
                      </NavigationMenu.Link>
                    )}
                  </NavigationMenu.Item>
                );
              })}
            </NavigationMenu.List>
          </NavigationMenu.Root>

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
