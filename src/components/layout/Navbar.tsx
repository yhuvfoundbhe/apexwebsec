"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Shield, ArrowRight } from "lucide-react";
import BrandLogo from "@/components/ui/BrandLogo";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" aria-hidden="true" />

      <nav
        className={cn(
          "border-b transition-all duration-300",
          scrolled
            ? "bg-[#030712]/90 backdrop-blur-xl border-card-border shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
            : "bg-[#030712]/60 backdrop-blur-md border-transparent"
        )}
        aria-label="Main navigation"
      >
        <div className="container-custom flex h-[4.25rem] md:h-[4.75rem] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          <BrandLogo />

          <div className="hidden lg:flex items-center gap-0.5 rounded-xl border border-white/5 bg-white/[0.02] p-1">
            {NAV_LINKS.map((link) => {
              const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200",
                    active
                      ? "text-primary bg-primary/10"
                      : "text-muted hover:text-foreground hover:bg-white/5"
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-primary" aria-hidden="true" />
                  )}
                </Link>
              );
            })}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/request-service"
              className="btn-secondary text-xs px-4 py-2.5 rounded-lg"
            >
              Request Service
            </Link>
            <Link
              href="/contact"
              className="btn-primary text-xs px-4 py-2.5 rounded-lg"
            >
              <Shield className="w-4 h-4" aria-hidden="true" />
              Get Protected
              <ArrowRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
            </Link>
          </div>

          <button
            type="button"
            className="lg:hidden p-2.5 text-foreground rounded-lg border border-white/10 hover:bg-white/5"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-card-border overflow-hidden bg-[#030712]/95 backdrop-blur-xl"
            >
              <div className="px-4 py-4 flex flex-col gap-1">
                {NAV_LINKS.map((link) => {
                  const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        "px-4 py-3 text-sm rounded-lg transition-colors",
                        active
                          ? "text-primary bg-primary/10 font-medium"
                          : "text-muted hover:text-foreground hover:bg-white/5"
                      )}
                      onClick={() => setOpen(false)}
                    >
                      {link.label}
                    </Link>
                  );
                })}
                <div className="flex flex-col gap-2 mt-3 pt-3 border-t border-card-border">
                  <Link href="/request-service" className="btn-secondary text-center" onClick={() => setOpen(false)}>
                    Request Service
                  </Link>
                  <Link href="/contact" className="btn-primary text-center" onClick={() => setOpen(false)}>
                    Get Protected
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
