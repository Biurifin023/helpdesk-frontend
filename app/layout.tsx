import type { Metadata } from "next";
import { Lato } from "next/font/google";
import "./globals.css";

const lato = Lato({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-lato",
});

const siteUrl =
  process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

const siteName = "HelpDesk";
const title = "HelpDesk | Plataforma de Chamados";
const description =
  "Sistema de help desk para abrir, acompanhar e gerenciar chamados de suporte com painéis para administrador, técnico e cliente.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s | ${siteName}`,
  },
  description,
  applicationName: siteName,
  keywords: [
    "help desk",
    "chamados",
    "suporte",
    "atendimento",
    "tickets",
    "técnico",
    "cliente",
    "administrador",
  ],
  authors: [{ name: "Vitor Luiz" }],
  creator: "Vitor Luiz",
  publisher: "Vitor Luiz",
  category: "technology",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName,
    title,
    description,
  
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "HelpDesk — Plataforma de Chamados",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${lato.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
