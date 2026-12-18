"use client";

import {
    createContext,
    useContext,
    useEffect,
    useSyncExternalStore,
    type ReactNode,
} from "react";

export type ThemeMode = "system" | "dark" | "light";

interface ThemeContextValue {
    theme: ThemeMode;
    setTheme: (theme: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);
const STORAGE_KEY = "zsoe-portfolio-theme";
const THEME_CHANGE_EVENT = "portfolio-theme-change";

function getTheme(): ThemeMode {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "system" || saved === "light" ? saved : "dark";
}

function getDefaultTheme(): ThemeMode {
    return "dark";
}

function subscribeToTheme(onChange: () => void) {
    window.addEventListener(THEME_CHANGE_EVENT, onChange);
    window.addEventListener("storage", onChange);
    return () => {
        window.removeEventListener(THEME_CHANGE_EVENT, onChange);
        window.removeEventListener("storage", onChange);
    };
}

function setTheme(theme: ThemeMode) {
    window.localStorage.setItem(STORAGE_KEY, theme);
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
}

export function ThemeProvider({ children }: { children: ReactNode }) {
    const theme = useSyncExternalStore(subscribeToTheme, getTheme, getDefaultTheme);

    useEffect(() => {
        const root = document.documentElement;
        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

        const applyTheme = () => {
            const isDark = theme === "dark" || (theme === "system" && mediaQuery.matches);
            root.dataset.theme = isDark ? "dark" : "light";
        };

        applyTheme();

        if (theme === "system") {
            mediaQuery.addEventListener("change", applyTheme);
            return () => mediaQuery.removeEventListener("change", applyTheme);
        }
    }, [theme]);

    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error("useTheme must be used within ThemeProvider");
    }

    return context;
}
