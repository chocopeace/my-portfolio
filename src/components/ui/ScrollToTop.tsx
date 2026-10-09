"use client";

import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

export default function ScrollToTop() {
const [visible, setVisible] = useState(false);

useEffect(() => {
    const handleScroll = () => {
        setVisible(window.scrollY > 350);
    };

    // Check the current scroll position on mount.
    handleScroll();

    window.addEventListener("scroll", handleScroll, {
        passive: true,
    });

    return () => {
        window.removeEventListener("scroll", handleScroll);
    };
}, []);

function scrollTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth",
    });
}

return (
    <button
        type="button"
        onClick={scrollTop}
        aria-label="Scroll to top"
        aria-hidden={!visible}
        tabIndex={visible ? 0 : -1}
        className={`
            fixed
            bottom-6
            right-6
            md:bottom-8
            md:right-8
            z-50
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-full
            border
            border-blue-400/30
            bg-blue-600
            text-white
            shadow-lg
            shadow-blue-600/20
            transition-all
            duration-300
            hover:bg-blue-500
            hover:shadow-blue-500/30
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-blue-400
            focus-visible:ring-offset-2
            focus-visible:ring-offset-slate-950
            ${
                visible
                    ? "translate-y-0 opacity-100"
                    : "pointer-events-none translate-y-5 opacity-0"
            }
        `}
    >
        <FaArrowUp aria-hidden="true" />
    </button>
);
}
