import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Portfolio",
  description: "Portfolio sederhana dengan Next.js + Tailwind",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="bg-[#f2f2f2] px-6 py-4 flex justify-between items-center border-b border-green-400/20">
          <h1 className="text-xl font-bold text-green-900">MyPortfolio</h1>
          <nav className="flex gap-6">
            <a href="/" className="text-green font-bold hover:text-green-300 transition-colors duration-300">Home</a>
            <a href="/about" className="text-green font-bold hover:text-green-300 transition-colors duration-300">About</a>
          </nav>
        </header>
        <main className="bg-green-50 min-h-screen">{children}</main>
      </body>
    </html>
  );
}
