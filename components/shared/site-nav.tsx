"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { LanguageToggle } from "@/components/shared/language-toggle";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { useLanguage } from "@/components/shared/language-provider";
import { dictionary } from "@/lib/i18n";

export interface NavItem {
  id: string;
  label: string;
}

interface SiteNavProps {
  name: string;
  items: NavItem[];
}

export function SiteNav({ name, items }: SiteNavProps) {
  // null while the hero is on screen (no section active yet).
  const [activeId, setActiveId] = useState<string | null>(null);
  // Becomes true once a section has been active, so a deep link like
  // /#experiencia isn't cleared while the page is still at the top, before
  // the browser has jumped to it.
  const reachedContent = useRef(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { locale } = useLanguage();
  const t = dictionary[locale].mobileNav;

  // Close the mobile menu with Escape, and if the viewport grows to the
  // desktop layout (where the inline nav takes over).
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const desktop = window.matchMedia("(min-width: 1280px)");
    const onResize = () => desktop.matches && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [menuOpen]);

  useEffect(() => {
    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setActiveId((prev) => {
          const visible = entries.filter((entry) => entry.isIntersecting);
          if (visible.length === 0) {
            // Scrolled back up into the hero.
            return window.scrollY < window.innerHeight * 0.6 ? null : prev;
          }
          const topmost = visible.reduce((a, b) =>
            a.boundingClientRect.top < b.boundingClientRect.top ? a : b
          );
          return topmost.target.id;
        });
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  // Keep the URL hash in step with the section on screen, so a reload or a
  // shared link opens where the visitor actually is instead of a stale
  // anchor. replaceState: scrolling shouldn't pile up history entries.
  useEffect(() => {
    if (activeId) reachedContent.current = true;
    else if (!reachedContent.current) return;

    const hash = activeId ? `#${activeId}` : "";
    if (window.location.hash === hash) return;
    window.history.replaceState(
      window.history.state,
      "",
      `${window.location.pathname}${window.location.search}${hash}`
    );
  }, [activeId]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="#inicio"
          className="shrink-0 text-base font-semibold tracking-tight whitespace-nowrap"
        >
          {name}
        </Link>

        <div className="flex items-center gap-2">
          <nav className="mr-2 hidden items-center gap-4 text-sm whitespace-nowrap text-muted-foreground xl:flex">
            {items.map((item) => {
              const isActive = item.id === activeId;
              return (
                <Link
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "group relative py-1 transition-colors hover:text-foreground",
                    isActive && "text-foreground"
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-brand-text transition-transform duration-300 ease-out",
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <ThemeToggle />
          <LanguageToggle />

          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 xl:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? t.close : t.open}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          className="border-t border-border bg-background/95 backdrop-blur-sm xl:hidden"
        >
          <ul className="mx-auto flex max-h-[calc(100dvh-4rem)] max-w-6xl flex-col overflow-y-auto px-4 py-2 sm:px-6">
            {items.map((item) => {
              const isActive = item.id === activeId;
              return (
                <li key={item.id}>
                  <Link
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "block rounded-md px-2 py-3 text-base text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
                      isActive && "font-medium text-foreground"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
