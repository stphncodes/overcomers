import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import MinistriesScroll from "@/components/sections/MinistriesScroll";
import CallToAction from "@/components/sections/CallToAction";

export const metadata: Metadata = {
  title: "Ministries",
  description:
    "Find your place in the family. Kingdom Kids, Overcomers Youth, Women's & Men's Fellowship, Evangelism, Prayer Warriors, Worship & Arts, and Community Welfare at JCFOLOM – Overcomers Assembly.",
  alternates: { canonical: "/ministries" },
};

export default function MinistriesPage() {
  return (
    <>
      <PageHero
        crumb="Ministries"
        eyebrow="Get Involved"
        title="Our Ministries"
        subtitle="Eight communities serving every season of life. Scroll through and discover where you belong."
      />
      <MinistriesScroll />
      <CallToAction
        title="Not sure where to start?"
        subtitle="Tell us a little about yourself and we'll help you find your people."
        primary={{ label: "Connect With Us", href: "/contact" }}
        secondary={{ label: "Upcoming Events", href: "/events" }}
      />
    </>
  );
}
