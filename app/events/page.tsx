import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import EventsView from "@/components/sections/EventsView";
import CallToAction from "@/components/sections/CallToAction";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Join us. Sunday Worship at 8:00 AM & 10:00 AM, Midweek Bible Study on Wednesdays, Prayer Night on Fridays, plus special gatherings at JCFOLOM – Overcomers Assembly, Jalingo.",
  alternates: { canonical: "/events" },
};

export default function EventsPage() {
  return (
    <>
      <PageHero
        crumb="Events"
        eyebrow="Gather With Us"
        title="Events & Calendar"
        subtitle="From weekly worship to special celebrations — here's everything happening in our family."
      />
      <EventsView />
      <CallToAction
        title="We'd love to see you there"
        subtitle="Come as you are. There's always room at the table."
        primary={{ label: "Get Directions", href: "/contact" }}
        secondary={{ label: "Watch a Sermon", href: "/sermons" }}
      />
    </>
  );
}
