import type { Metadata } from "next";
import { Marcellus } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";

const marcellus = Marcellus({
  variable: "--font-marcellus",
  subsets: ["latin"],
  weight: ["400"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AMANO Technologies | Websites, Software and Automation in Kenya",
    template: "%s | AMANO Technologies",
  },
  description:
    "Websites, business software, AI and automation for businesses, schools and institutions in Kenya.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "AMANO Technologies",
    description:
      "Websites, business software, AI and automation for businesses, schools and institutions in Kenya.",
    type: "website",
    locale: "en_KE",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={marcellus.variable}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
