import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Formation Pratique EPANET | CIFOMA - Wemtenga & En Ligne",
  description:
    "Maîtrisez le dimensionnement et la simulation des réseaux d'eau avec le logiciel EPANET. Formation certifiante en présentiel à Wemtenga (Ouagadougou) et en ligne.",
  openGraph: {
    title: "Formation Pratique EPANET - CIFOMA",
    description:
      "Devenez opérationnel en ingénierie hydraulique. Tarif: 35 000 FCFA.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body
        className={`${inter.className} bg-slate-950 text-slate-100 antialiased selection:bg-amber-500 selection:text-slate-950`}
      >
        {children}
      </body>
    </html>
  );
}