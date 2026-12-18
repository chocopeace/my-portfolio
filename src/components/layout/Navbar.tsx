"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";

import Container from "@/components/ui/Container";
import { NAV_ITEMS } from "@/constants/navigation";
import useActiveSection from "@/hooks/useActiveSection";
import { useTheme, type ThemeMode } from "@/components/providers/ThemeProvider";

const THEME_OPTIONS: { label: string; value: ThemeMode }[] = [
  { label: "System", value: "system" },
  { label: "Dark", value: "dark" },
  { label: "Light", value: "light" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const activeSection = useActiveSection();
  const { theme, setTheme } = useTheme();

  const handleClick = (
    e: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();

    const id = href.replace(/^#/, "");
    const target = document.getElementById(id);

    if (!target) return;

    const nextUrl =
      window.location.pathname +
      window.location.search +
      `#${id}`;

    window.history.replaceState(null, "", nextUrl);

    setOpen(false);

    target.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

  };

  const renderNavItems = () =>
    NAV_ITEMS.map((item) => {
      const id = item.href.replace(/^#/, "");
      const isActive = activeSection === id;


      return (
        <a
          key={item.href}
          href={item.href}
          onClick={(e) => handleClick(e, item.href)}
          aria-current={isActive ? "location" : undefined}
          className={`transition-colors duration-300 ${isActive
            ? "text-blue-500"
            : "text-[var(--text-secondary)] hover:text-blue-500"
            }`}
        >
          {item.label}
        </a>
      );
    });

  const renderThemeSelector = () => (<fieldset
    className="flex items-center gap-3 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm"
    aria-label="Choose color theme"
  >
    {THEME_OPTIONS.map((option) => (<label
      key={option.value}
      className="flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-[var(--text-secondary)]"
    >
      <input
        type="radio"
        name="portfolio-theme"
        value={option.value}
        checked={theme === option.value}
        onChange={() => setTheme(option.value)}
        className="accent-blue-500"
      />
      {option.label} </label>
    ))} </fieldset>
  );

  return (<nav className="fixed top-0 z-50 w-full border-b border-[var(--border)] bg-[var(--navbar-background)] backdrop-blur-xl"> <Container> <div className="flex min-h-20 items-center justify-between gap-4">
    <Link
      href="#home"
      onClick={(e) => handleClick(e, "#home")}
      className="text-2xl font-bold text-[var(--text-primary)]"
    >
      ZSOE </Link>

    <div className="hidden items-center gap-6 lg:flex">
      {renderNavItems()}
      {renderThemeSelector()}
    </div>

    <button
      type="button"
      onClick={() => setOpen((previous) => !previous)}
      className="text-3xl text-[var(--text-secondary)] lg:hidden"
      aria-label={open ? "Close Menu" : "Open Menu"}
      aria-expanded={open}
    >
      {open ? "×" : "☰"}
    </button>
  </div>

    {open && (
      <div className="border-t border-[var(--border)] py-6 lg:hidden">
        <div className="flex flex-col gap-6">
          {renderNavItems()}
          {renderThemeSelector()}
        </div>
      </div>
    )}
  </Container>
  </nav>

  );
}
