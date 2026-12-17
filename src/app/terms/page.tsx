import type { Metadata } from "next";
import { PageHero } from "@/components/hero";
import { Container } from "@/components/ui";

export const metadata: Metadata = { title: "Terms & Conditions", description: "Terms and conditions placeholder for AMANO." };

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms &amp; Conditions." description="These terms are a placeholder and must be reviewed by qualified counsel before publication." />
      <section className="section"><Container><div className="content-prose"><p>Project scope, pricing, intellectual property, delivery, support and liability terms must be documented in a signed project agreement. Website content does not replace a contract.</p><p>Published prices are starting rates and final quotations depend on scope.</p></div></Container></section>
    </>
  );
}
