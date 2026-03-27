import type { Metadata } from "next";
import { Syne, DM_Sans, DM_Mono } from "next/font/google";
import "./globals.css";

/* ─── Fonts ─────────────────────────────────────────── */
const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["300", "400", "500"],
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-dm-mono",
  weight: ["300", "400", "500"],
});

/* ─── SEO Metadata ───────────────────────────────────── */
export const metadata: Metadata = {
  title: "Davi Barros — Portfolio",
  description:
    "Portfólio pessoal de Davi Barros — projetos pessoais e acadêmicos em software, dados e mais.",
  keywords: ["Davi Barros", "portfolio", "developer", "projects", "GitHub"],
  authors: [{ name: "Davi Barros" }],
  openGraph: {
    title: "Davi Barros — Portfolio",
    description: "Projetos pessoais e acadêmicos de Davi Barros.",
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Davi Barros — Portfolio",
    description: "Projetos pessoais e acadêmicos de Davi Barros.",
  },
  // ── Vercel / domain: update with your real URL after deploy ──
  metadataBase: new URL("https://davibarros.vercel.app"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="dark">
      <body
        className={`${syne.variable} ${dmSans.variable} ${dmMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
