import type { Metadata } from "next";
import { PageHero } from "@/components/hero";
import { Container } from "@/components/ui";

export const metadata: Metadata = { title: "Privacy Policy", description: "Privacy policy placeholder for AMANO." };

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy." description="This policy is a placeholder and must be reviewed against the final data collection and hosting configuration." />
      <section className="section"><Container><div className="content-prose"><p>AMANO does not currently operate a configured backend or form storage service. Any future policy must identify the data collected, its purpose, retention, security measures and user rights.</p><p>For verified privacy information, contact AMANO through the official channels once they are confirmed.</p></div></Container></section>
    </>
  );
}
