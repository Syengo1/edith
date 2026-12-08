// src/components/layout/SiteHeader.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Menu } from "lucide-react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

interface SiteHeaderProps {
  organizationName: string;
}

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/impact", label: "Impact" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact" },
] as const;

export function SiteHeader({ organizationName }: SiteHeaderProps) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const nextScrolled = latest > 16;
    if (nextScrolled !== isScrolled) {
      setIsScrolled(nextScrolled);
    }
  });

  const isActivePath = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300",
        isScrolled
          ? "border-b border-border/80 bg-background/90 shadow-sm backdrop-blur-md"
          : "border-b border-transparent bg-background/75 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <BrandLogo name={organizationName} size="md" priority />

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => {
            const active = isActivePath(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative rounded-md px-3.5 py-2 text-sm font-medium transition-colors",
                  active
                    ? "text-brand-cerulean"
                    : "text-foreground/80 hover:text-brand-cerulean"
                )}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="header-active-indicator"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-x-3 bottom-0.5 h-0.5 rounded-full bg-brand-cerulean"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/donate"
            className={cn(
              buttonVariants({ size: "default" }),
              "gap-2 rounded-full bg-brand-gold px-5 font-semibold text-brand-navy shadow-xs hover:bg-brand-gold/90"
            )}
          >
            <Heart className="size-4 fill-brand-navy/15" aria-hidden="true" />
            Donate Now
          </Link>
        </div>

        {/* Mobile Actions & Drawer */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/donate"
            className={cn(
              buttonVariants({ size: "sm" }),
              "gap-1.5 rounded-full bg-brand-gold px-3.5 text-xs font-semibold text-brand-navy hover:bg-brand-gold/90"
            )}
          >
            <Heart className="size-3.5" aria-hidden="true" />
            Donate
          </Link>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Open navigation menu"
                  className="border-border/80"
                />
              }
            >
              <Menu className="size-5" aria-hidden="true" />
            </SheetTrigger>

            <SheetContent
              side="right"
              className="flex w-[86vw] max-w-sm flex-col p-6"
            >
              <SheetHeader className="text-left">
                <SheetTitle className="font-display text-lg text-brand-navy">
                  {organizationName}
                </SheetTitle>
                <SheetDescription>
                  Explore our programs, community impact, and ways to give.
                </SheetDescription>
              </SheetHeader>

              <nav
                aria-label="Mobile Navigation"
                className="mt-6 flex flex-1 flex-col gap-1"
              >
                {NAV_LINKS.map((item) => {
                  const active = isActivePath(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between rounded-lg px-3.5 py-3 text-base font-medium transition-colors",
                        active
                          ? "bg-brand-cerulean-light text-brand-cerulean"
                          : "text-foreground hover:bg-muted"
                      )}
                    >
                      <span>{item.label}</span>
                      {active && (
                        <span
                          className="size-2 rounded-full bg-brand-cerulean"
                          aria-hidden="true"
                        />
                      )}
                    </Link>
                  );
                })}
              </nav>

              <div className="border-t border-border pt-5">
                <Link
                  href="/donate"
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "w-full gap-2 rounded-full bg-brand-gold font-semibold text-brand-navy hover:bg-brand-gold/90"
                  )}
                >
                  <Heart className="size-4" aria-hidden="true" />
                  Support Our Mission
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}