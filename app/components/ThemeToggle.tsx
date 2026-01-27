"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

export default function ThemeToggle() {
    const { theme, setTheme, resolvedTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => setMounted(true), []);
    if (!mounted) return <div className="h-9 w-9" />;

    const current = theme === "system" ? resolvedTheme : theme;
    const isDark = current === "dark";

    return (
        <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200/20 bg-white/5 text-sm text-zinc-200 hover:bg-white/10 active:scale-95"
            aria-label="Toggle theme"
            title="Toggle theme"
        >
            {isDark ? "🌙" : "☀️"}
        </button>
    );
}
