
"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { NAV_ITEMS } from "@/constants/navigation";
import useActiveSection from "@/hooks/useActiveSection";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const activeSection = useActiveSection();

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
          className={`transition-colors duration-300 ${
            isActive
              ? "text-blue-400"
              : "text-slate-300 hover:text-blue-400"
          }`}
        >
          {item.label}
        </a>
      );
    });

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur-xl">
      <Container>
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link
            href="#home"
            onClick={(e) => handleClick(e, "#home")}
            className="text-2xl font-bold text-white"
          >
            ZSOE
          </Link>

          {/* Desktop Menu */}
          <div className="hidden items-center gap-8 md:flex">
            {renderNavItems()}

            {/* <Button href="/Bachelor-S.pdf"> */}
            <Button href="/Bachelor-S.jpg">
              Resume
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setOpen((previous) => !previous)}
            className="text-3xl text-slate-300 md:hidden"
            aria-label={open ? "Close Menu" : "Open Menu"}
            aria-expanded={open}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="border-t border-slate-800 py-6 md:hidden">
            <div className="flex flex-col gap-6">
              {renderNavItems()}

              {/* <Button href="/Bachelor-S.pdf"> */}
              <Button href="/Bachelor-S.jpg">
                Download Resume
              </Button>
            </div>
          </div>
        )}
      </Container>
    </nav>
  );
}