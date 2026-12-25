import type { Metadata } from "next";
import Link from "next/link";
import { storiesUrl } from "@/lib/catalog";
import { siteUrl } from "@/lib/site";
import Providers from "./providers";
import ThemeToggle from "./components/ThemeToggle";
import "./globals.css";

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    alternates: { types: { "application/feed+json": siteUrl + "/feed.json" } },
    title: { default: "Developday · 개발 노트", template: "%s · Developday" },
    description: "Developday Stories의 기술 글과 GitHub 개발 노트를 모아 읽고 검색하세요.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="ko" suppressHydrationWarning>
            <body>
                <Providers>
                    <a className="skip" href="#main">본문으로 이동</a>
                    <header>
                        <nav className="wrap" aria-label="주 메뉴">
                            <Link className="brand" href="/">
                                <svg width="34" height="32" viewBox="0 0 34 32" aria-hidden="true">
                                    <path fill="currentColor" d="M0 3h11a13 13 0 0 1 0 26H0l5-7h6a6 6 0 0 0 0-12H5Z"/>
                                    <path fill="currentColor" opacity=".48" d="M16 3h4a13 13 0 0 1 0 26h-4c14-4 14-22 0-26"/>
                                </svg>
                                Developday
                            </Link>
                            <Link href="/roadmap/">로드맵</Link>
                            <Link href="/labs/">실습실</Link>
                            <Link href="/projects/">프로젝트</Link>
                            <Link href="/tags/">태그</Link>
                            <a href={storiesUrl}>Stories ↗</a>
                            <ThemeToggle />
                        </nav>
                    </header>
                    <main className="wrap" id="main">{children}</main>
                    <footer className="wrap">
                        <span>© {new Date().getFullYear()} Developday</span>
                        <a href="https://github.com/develupday/developday.github.io">GitHub ↗</a>
                    </footer>
                </Providers>
            </body>
        </html>
    );
}
