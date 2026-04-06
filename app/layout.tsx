import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";

import "./tailwind.css";
import "./globals.scss";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
});

export const metadata: Metadata = {
  title: {
    default: "Mais pacientes com agenda organizada",
    template: "%s | Landing para Psicólogas",
  },
  description:
    "Estrutura para psicólogas atraírem mais pacientes com previsibilidade, agenda organizada e posicionamento ético.",
  openGraph: {
    title: "Mais pacientes com agenda organizada",
    description:
      "Landing pensada para psicólogas que querem crescer com ética, segurança e conforto.",
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mais pacientes com agenda organizada",
    description:
      "Previsibilidade, ética e conforto para psicólogas que querem crescer com consistência.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${manrope.variable} ${fraunces.variable}`}>
      <body className="min-h-screen bg-transparent text-ink-950 antialiased">
        {children}
      </body>
    </html>
  );
}
