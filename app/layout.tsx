import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "SkillSwap AI",
  description: "AI-powered peer learning for students."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        {children}
        <div className="sr-only">
          <Link href="/">SkillSwap AI</Link>
        </div>
      </body>
    </html>
  );
}
