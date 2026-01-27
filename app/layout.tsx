import "./globals.css";

export const metadata = {
    title: "developday",
    description: "React / Spring Boot / Python / Remix / Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="ko">
        <body className="min-h-dvh bg-zinc-950 text-zinc-50 antialiased">
        <div className="mx-auto max-w-3xl px-4">
            <header className="flex items-center justify-between py-10">
                <a href="/" className="text-lg font-semibold tracking-tight">
                    developday
                </a>
                <nav className="flex gap-4 text-sm text-zinc-300">
                    <a className="hover:text-white" href="/tags">
                        Tags
                    </a>
                    <a className="hover:text-white" href="/about">
                        About
                    </a>
                </nav>
            </header>

            <main className="pb-16">{children}</main>

            <footer className="py-10 text-sm text-zinc-400">
                © {new Date().getFullYear()} developday
            </footer>
        </div>
        </body>
        </html>
    );
}
