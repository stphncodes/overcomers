import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import SermonsView from "@/components/sections/SermonsView";
import CallToAction from "@/components/sections/CallToAction";

export const metadata: Metadata = {
  title: "Sermons",
  description:
    "Watch and listen to Spirit-filled messages from JCFOLOM – Overcomers Assembly. Sunday services, Bible studies, and special meetings from Bishop Jesse Dibal and the pastorate team.",
  alternates: { canonical: "/sermons" },
};

export default function SermonsPage() {
  return (
    <>
      <PageHero
        crumb="Sermons"
        eyebrow="The Living Word"
        title="Messages & Teaching"
        subtitle="Be encouraged, challenged, and built up in your faith. Catch up on what God has been speaking to our family."
      />
      <SermonsView />
      <CallToAction
        title="Hear the Word with us this Sunday"
        subtitle="Services at 8:00 AM & 10:00 AM. There is room for you."
        primary={{ label: "Plan a Visit", href: "/contact" }}
        secondary={{ label: "Our Story", href: "/about" }}
      />
    </>
  );
}
