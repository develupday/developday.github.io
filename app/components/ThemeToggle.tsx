"use client";

import { useTheme } from "next-themes";

export default function ThemeToggle() {
    const { resolvedTheme, setTheme } = useTheme();
    // 변경: 테마 아이콘은 CSS로 전환해 마운트 후 추가 렌더링을 없앤다.
    return (
        <button className="theme" type="button" aria-label="밝은 테마와 어두운 테마 전환"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path className="moon" d="M21 13A9 9 0 1 1 11 3a8 8 0 0 0 10 10Z"/>
                <g className="sun">
                    <circle cx="12" cy="12" r="4"/>
                    <path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>
                </g>
            </svg>
        </button>
    );
}
