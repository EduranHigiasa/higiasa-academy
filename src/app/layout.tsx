import type { Metadata, Viewport } from "next";
import { Inter, Sansation } from "next/font/google";
import "./globals.css";

const sansation = Sansation({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-sansation", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: { default: "HIGIASA ACADEMY · Capacitación en Igualdad Salarial", template: "%s · HIGIASA ACADEMY" },
  description: "Capacitación anual en igualdad salarial conforme al Acuerdo Ministerial MDT-2025-006, reformado por el Acuerdo Ministerial MTDH-2026-049.",
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#5D787F", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-EC" className={`${sansation.variable} ${inter.variable}`}>
      <body className="min-h-dvh antialiased">
        <a href="#contenido" className="skip-link">Saltar al contenido</a>
        {children}
      </body>
    </html>
  );
}
