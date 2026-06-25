import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import HistoryTimeline from "@/components/sections/HistoryTimeline";
import VisionMission from "@/components/sections/VisionMission";
import CoreValuesGrid from "@/components/sections/CoreValuesGrid";
import LeadershipGrid from "@/components/sections/LeadershipGrid";
import CallToAction from "@/components/sections/CallToAction";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "The story of JCFOLOM – Overcomers Assembly. Founded in 1995 in Biu, Borno State, now home to Streams of Life, Jalingo. Our history, vision, mission, values, and leadership.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        eyebrow="Since 1995"
        title="Our Story"
        subtitle="More than a church — one big family in Christ Jesus, advancing God's kingdom across Northeastern Nigeria and beyond."
      />
      <HistoryTimeline />
      <VisionMission />
      <CoreValuesGrid />
      <LeadershipGrid />
      <CallToAction
        title="There's a place for you in this family"
        subtitle="Whatever your story, you are welcome here. Come and see."
        primary={{ label: "Plan a Visit", href: "/contact" }}
        secondary={{ label: "Explore Ministries", href: "/ministries" }}
      />
    </>
  );
}
