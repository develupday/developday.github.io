import "./globals.css";
import Providers from "./providers";
import ThemeToggle from "./components/ThemeToggle";

export const metadata = {
    title: "developday",
    description: "React / Spring Boot / Python / Remix / Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="ko" suppressHydrationWarning>
        <body className="min-h-dvh bg-white text-zinc-950 antialiased dark:bg-zinc-950 dark:text-zinc-50">
        <Providers>
            <div className="mx-auto max-w-3xl px-4">
                <header className="flex items-center justify-between py-10">
                    <a href="/" className="text-lg font-semibold tracking-tight">
                        developday
                    </a>

                    <div className="flex items-center gap-3">
                        <nav className="flex gap-4 text-sm text-zinc-600 dark:text-zinc-300">
                            <a className="hover:text-zinc-950 dark:hover:text-white" href="/tags">
                                Tags
                            </a>
                            <a className="hover:text-zinc-950 dark:hover:text-white" href="/about">
                                About
                            </a>
                        </nav>
                        <ThemeToggle />
                    </div>
                </header>

                <main className="pb-16">{children}</main>

                <footer className="py-10 text-sm text-zinc-500 dark:text-zinc-400">
                    © {new Date().getFullYear()} developday
                </footer>
            </div>
        </Providers>
        </body>
        </html>
    );
}
