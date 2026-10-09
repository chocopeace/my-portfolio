"use client";

import { useEffect } from "react";

export default function ScrollSpy() {
    useEffect(() => {

        const sections = document.querySelectorAll<HTMLElement>("section[id]");

        const handleScroll = () => {

            const scrollPosition = window.scrollY + 180;

            let current = "";

            sections.forEach((section) => {

                if (
                    scrollPosition >= section.offsetTop &&
                    scrollPosition < section.offsetTop + section.offsetHeight
                ) {
                    current = section.id;
                }

            });

            if (current) {

                window.history.replaceState(
                    null,
                    "",
                    `#${current}`
                );

            }

        };

        window.addEventListener("scroll", handleScroll);

        handleScroll();

        return () => {

            window.removeEventListener("scroll", handleScroll);

        };

    }, []);

    return null;
}