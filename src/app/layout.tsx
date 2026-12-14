import type { Metadata } from "next";
import { Manrope, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/lib/site";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://clube.peoplesync.com.br"),
  title: {
    default: "Clube PeopleSync | Conhecimento que transforma a gestão de pessoas",
    template: "%s | Clube PeopleSync",
  },
  description: site.description,
  keywords: [
    "gestão de pessoas",
    "recursos humanos",
    "RH",
    "liderança",
    "recrutamento e seleção",
    "desenvolvimento profissional",
    "PeopleSync",
    "PeopleMind",
  ],
  authors: [{ name: "PeopleSync" }],
  creator: "PeopleSync",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Clube PeopleSync",
    title: "Clube PeopleSync | Conhecimento que transforma a gestão de pessoas",
    description: site.description,
    images: ["/og-clube.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Clube PeopleSync",
    description: site.description,
    images: ["/og-clube.png"],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/icon.png", apple: "/apple-icon.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${manrope.variable} ${sourceSerif.variable}`}>
      <body>
        <Header />
        <main id="conteudo">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
