"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { FileText, Mail, Menu, X } from "lucide-react";
import { profileData } from "@/data/profile";

const NAV_ITEMS = [
  { href: "#about", label: "Sobre", id: "about", number: "02" },
  { href: "#projects", label: "Trabalho", id: "projects", number: "03" },
  { href: "#trajectory", label: "Trajetória", id: "trajectory", number: "04" },
  { href: "#outside-code", label: "Fora do código", id: "outside-code", number: "07" },
  { href: "#contact", label: "Contato", id: "contact", number: "08" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const shouldReduceMotion = useReducedMotion();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);

  const closeMenu = useCallback(() => {
    menuPanelRef.current?.setAttribute("inert", "");
    setIsOpen(false);
  }, []);
  const toggleMenu = () => {
    if (isOpen) {
      closeMenu();
      return;
    }
    menuPanelRef.current?.removeAttribute("inert");
    setIsOpen(true);
  };

  useEffect(() => {
    let frame = 0;

    const updateActiveSection = () => {
      frame = 0;
      const headerHeight = 64;
      const availableHeight = Math.max(window.innerHeight - headerHeight, 1);
      const readingBandStart = headerHeight + availableHeight * 0.25;
      const readingBandEnd = headerHeight + availableHeight * 0.55;
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("main section[id]"),
      );
      let currentSection = "";
      let greatestOverlap = 0;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const overlap = Math.max(
          0,
          Math.min(rect.bottom, readingBandEnd) -
            Math.max(rect.top, readingBandStart),
        );
        if (overlap > greatestOverlap) {
          greatestOverlap = overlap;
          currentSection = section.id;
        }
      });

      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        0,
      );
      const scrollLimitOffset = window.scrollY - maxScroll;
      let limitWinningSection = "";
      let greatestLimitOverlap = 0;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const overlap = Math.max(
          0,
          Math.min(rect.bottom + scrollLimitOffset, readingBandEnd) -
            Math.max(rect.top + scrollLimitOffset, readingBandStart),
        );
        if (overlap > greatestLimitOverlap) {
          greatestLimitOverlap = overlap;
          limitWinningSection = section.id;
        }
      });

      const lastNavSection = [...sections]
        .reverse()
        .find((section) => NAV_ITEMS.some(({ id }) => id === section.id));

      if (
        maxScroll > 0 &&
        lastNavSection &&
        limitWinningSection !== lastNavSection.id
      ) {
        const rect = lastNavSection.getBoundingClientRect();
        const visibleHeight = Math.max(
          0,
          Math.min(rect.bottom, window.innerHeight) -
            Math.max(rect.top, headerHeight),
        );
        const boundaryVisible =
          rect.top >= headerHeight && visibleHeight / rect.height >= 0.9;

        if (boundaryVisible) currentSection = lastNavSection.id;
      }

      const nextActiveSection = NAV_ITEMS.some(
        ({ id }) => id === currentSection,
      )
        ? currentSection
        : "";

      setActiveSection((previous) =>
        previous === nextActiveSection ? previous : nextActiveSection,
      );
    };

    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(updateActiveSection);
    };

    const scheduleResizeUpdate = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(updateActiveSection);
      });
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleResizeUpdate);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleResizeUpdate);
    };
  }, []);

  useEffect(() => {
    if (isOpen) menuPanelRef.current?.removeAttribute("inert");
  }, [isOpen]);

  useEffect(() => {
    const desktopMedia = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (desktopMedia.matches) closeMenu();
    };

    desktopMedia.addEventListener("change", closeOnDesktop);
    return () => desktopMedia.removeEventListener("change", closeOnDesktop);
  }, [closeMenu]);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      closeMenu();
      menuButtonRef.current?.focus();
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, closeMenu]);

  return (
    <motion.header
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45 }}
      className="motion-reduce-final fixed left-0 right-0 top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-sm"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link
          href="/"
          onClick={closeMenu}
          className="inline-flex min-h-6 items-center font-mono text-sm font-semibold tracking-[0.12em] text-text-primary transition-colors hover:text-accent"
        >
          GAEL<span className="text-accent">.</span>GUZMAN
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            const linkClass =
              "relative py-2 text-xs uppercase tracking-[0.12em] transition-colors " +
              (isActive
                ? "text-text-primary"
                : "text-text-secondary hover:text-text-primary");

            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={linkClass}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeSectionIndicator"
                    className="absolute -bottom-px left-0 right-0 h-px bg-accent"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 text-text-secondary">
          <a
            href={profileData.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden p-1 transition-colors hover:text-text-primary sm:block"
            aria-label="GitHub"
          >
            <svg
              width={17}
              height={17}
              className="fill-current"
              viewBox="0 0 24 24"
            >
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
          </a>

          <a
            href={profileData.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden p-1 transition-colors hover:text-text-primary sm:block"
            aria-label="LinkedIn"
          >
            <svg
              width={17}
              height={17}
              className="fill-current"
              viewBox="0 0 24 24"
            >
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.762-2.239 5-5 5h14c2.762 0 5-2.238 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
          </a>

          <a
            href={"mailto:" + profileData.links.email}
            className="p-1 transition-colors hover:text-text-primary"
            aria-label="E-mail"
          >
            <Mail size={17} />
          </a>

          <a
            href="/Curriculo.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden p-1 transition-colors hover:text-text-primary sm:block"
            aria-label="Currículo"
          >
            <FileText size={17} />
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={toggleMenu}
            className="p-1 text-text-secondary transition-colors hover:text-text-primary lg:hidden"
            aria-label="Alternar menu"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div id="mobile-navigation" className="lg:hidden">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              ref={menuPanelRef}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
              className="motion-reduce-final max-h-[calc(100dvh_-_4rem)] w-full overflow-y-auto overscroll-contain border-t border-border bg-background"
            >
            <nav className="flex flex-col px-6 py-5 font-mono text-xs uppercase tracking-[0.14em]">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                const mobileClass =
                  "border-b border-border/60 py-4 transition-colors last:border-b-0 " +
                  (isActive
                    ? "text-accent"
                    : "text-text-secondary hover:text-text-primary");

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={closeMenu}
                    className={mobileClass}
                  >
                    <span className="mr-4 text-text-muted">{item.number}</span>
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </motion.div>
        )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
