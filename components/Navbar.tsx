"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import ThemeToggle from "./ThemeToggle";
import Button from "./Button";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Studio", href: "#studio" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.classList.toggle("scroll-locked", open);
    return () => document.body.classList.remove("scroll-locked");
  }, [open]);

  const handleLink = (href: string) => {
    setOpen(false);
    // Small timeout lets the menu close before scroll-jumping
    setTimeout(() => {
      const el = document.querySelector(href);
      el?.scrollIntoView({ behavior: "smooth" });
    }, 200);
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-500",
          scrolled
            ? "bg-surface/95 backdrop-blur-md border-b border-ink-line"
            : "bg-transparent"
        )}
        role="banner"
      >
        <div className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24">
          <div className="flex items-center justify-between h-[72px]">
            {/* Logo */}
            <a
              href="#"
              className={cn(
                "font-display text-xl tracking-[0.18em] uppercase transition-colors duration-300 focus-visible:outline-offset-4",
                scrolled ? "text-ink" : "text-ink"
              )}
              aria-label="Arya Studio — Home"
            >
              Arya Studio
            </a>

            {/* Desktop Nav */}
            <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleLink(link.href)}
                  className="text-sm font-body font-normal tracking-wide text-ink-muted hover:text-accent transition-colors duration-200 cursor-pointer focus-visible:text-accent"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Desktop: theme toggle + CTA */}
            <div className="hidden md:flex items-center gap-3">
              <ThemeToggle />
              <Button variant="primary" size="sm" onClick={() => handleLink("#contact")}>
                Book a Consult
              </Button>
            </div>

            {/* Mobile: theme toggle + hamburger */}
            <div className="md:hidden flex items-center gap-1 -mr-2">
              <ThemeToggle />
              <button
                onClick={() => setOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={open}
                aria-controls="mobile-menu"
                className="p-2 text-ink focus-visible:text-accent"
              >
                <Menu size={22} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: "100%" }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, x: "0%" }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 200 }}
            className="fixed inset-0 z-50 bg-surface flex flex-col px-6 sm:px-8 pt-6 sm:pt-8 pb-10 sm:pb-12"
          >
            {/* Close */}
            <div className="flex items-center justify-between mb-10 sm:mb-16">
              <span className="font-display text-xl tracking-[0.18em] uppercase text-ink">
                Arya Studio
              </span>
              <div className="flex items-center gap-1 -mr-2">
                <ThemeToggle />
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close navigation menu"
                  className="p-2 text-ink focus-visible:text-accent"
                >
                  <X size={22} strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* Links — text-4xl on small phones, text-5xl on larger */}
            <nav className="flex flex-col gap-5 sm:gap-6 flex-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((link, i) => (
                <motion.button
                  key={link.label}
                  onClick={() => handleLink(link.href)}
                  initial={reduceMotion ? {} : { opacity: 0, y: 16 }}
                  animate={reduceMotion ? {} : { opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.06, duration: 0.4 }}
                  className="text-left font-display text-4xl sm:text-5xl font-normal text-ink tracking-tight leading-none hover:text-accent transition-colors duration-200 cursor-pointer"
                >
                  {link.label}
                </motion.button>
              ))}
            </nav>

            {/* Mobile CTA */}
            <motion.div
              initial={reduceMotion ? {} : { opacity: 0, y: 12 }}
              animate={reduceMotion ? {} : { opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.4 }}
              className="mt-6 sm:mt-8"
            >
              <Button
                variant="primary"
                onClick={() => handleLink("#contact")}
                className="w-full"
              >
                Book a Consult
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
