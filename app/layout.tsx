import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "e-svitlo — графіки відключень",
  description: "Пошук адреси та перегляд графіка відключення електроенергії.",
  robots: { index: true, follow: true },
  openGraph: {
    title: "e-svitlo — графіки відключень",
    description: "Пошук адреси та перегляд графіка відключення електроенергії.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk">
      <body className="min-h-dvh bg-black text-white antialiased">
        {children}
      </body>
    </html>
  );
}
