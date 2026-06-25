import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import ContactView from "@/components/sections/ContactView";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with JCFOLOM – Overcomers Assembly. Visit us at Streams of Life, Jalingo (HQ) or our founding location in Biu, Borno State. Call, email, or send us a message.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumb="Contact"
        eyebrow="Say Hello"
        title="Get In Touch"
        subtitle="Questions, prayer requests, or planning your first visit — we're here and we'd love to connect."
      />
      <ContactView />
    </>
  );
}
