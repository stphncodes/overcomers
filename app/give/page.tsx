import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import ScriptureBanner from "@/components/sections/ScriptureBanner";
import GivingTiers from "@/components/sections/GivingTiers";
import BuildingFund from "@/components/sections/BuildingFund";
import CallToAction from "@/components/sections/CallToAction";

export const metadata: Metadata = {
  title: "Give",
  description:
    "Partner with JCFOLOM – Overcomers Assembly. Give online or by bank transfer to fuel worship, outreach, discipleship, and our building project. Test the Lord — Malachi 3:10.",
  alternates: { canonical: "/give" },
};

export default function GivePage() {
  return (
    <>
      <PageHero
        crumb="Give"
        eyebrow="Generosity"
        title="Give & Partner"
        subtitle="Worship God with your resources and join us in advancing His kingdom across the land."
      />
      <ScriptureBanner />
      <GivingTiers />
      <BuildingFund />
      <CallToAction
        title="Every seed sown is a kingdom advanced"
        subtitle="Thank you for partnering with what God is doing through Overcomers Assembly."
        primary={{ label: "Contact Us", href: "/contact" }}
        secondary={{ label: "Our Ministries", href: "/ministries" }}
      />
    </>
  );
}
