
"use client";

import { useEffect, useState } from "react";

export default function useActiveSection() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("section[id]")
    );

    if (sections.length === 0) return;

    const getSectionFromHash = () => {
      const hash = window.location.hash.slice(1);

      return sections.some((section) => section.id === hash)
        ? hash
        : sections[0].id;
    };

    const updateActiveSection = () => {
      const threshold = 160;
      let current = sections[0].id;

      for (const section of sections) {
        if (section.getBoundingClientRect().top <= threshold) {
          current = section.id;
        } else {
          break;
        }
      }

      const lastSection = sections[sections.length - 1];
      const reachedBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;

      if (reachedBottom) {
        current = lastSection.id;
      }

      setActiveSection(current);

      const nextUrl =
        window.location.pathname +
        window.location.search +
        `#${current}`;

      if (
        window.location.pathname +
          window.location.search +
          window.location.hash !==
        nextUrl
      ) {
        window.history.replaceState(null, "", nextUrl);
      }
    };

    // Keep the current hash during initial page loading.
    setActiveSection(getSectionFromHash());

    // Wait for the browser to restore the initial scroll position.
    const frame = window.requestAnimationFrame(updateActiveSection);

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });

    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return activeSection;
}