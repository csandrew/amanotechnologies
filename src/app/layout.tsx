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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://amanotechnologies.co.ke";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  name: "AMANO Technologies",
  url: siteUrl,
  email: "hello@amanotechnologies.co.ke",
  telephone: "+254735916581",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AMANO Technologies | Websites, Mobile apps, Software and Automation in Kenya",
    template: "%s | AMANO Technologies",
  },
  description:
    "Websites & mobile apps, business software, AI and automation for businesses, schools and institutions in Kenya.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "AMANO Technologies",
    description:
      "Websites & mobile apps, business software, AI and automation for businesses, schools and institutions in Kenya.",
    type: "website",
    locale: "en_KE",
    url: siteUrl,
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={marcellus.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
