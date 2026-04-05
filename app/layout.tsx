import type { Metadata } from "next";
import { IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import "./tailwind.css";
import "./globals.scss";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "Sistema de Landing Pages Modulares",
    template: "%s | Sistema de Landing Pages Modulares",
  },
  description:
    "Landing pages modulares combinando nicho, oferta e contexto de tráfego para gerar hipóteses de conversão mais limpas.",
  openGraph: {
    title: "Sistema de Landing Pages Modulares",
    description:
      "Combinações específicas de nicho, oferta e tráfego em páginas prontas para testar conversão.",
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sistema de Landing Pages Modulares",
    description:
      "Páginas específicas por nicho, oferta e origem do clique, desenhadas para teste de conversão.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${spaceGrotesk.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
