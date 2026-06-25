import Hero from "@/components/sections/Hero";
import QuickInfo from "@/components/sections/QuickInfo";
import WelcomeSection from "@/components/sections/WelcomeSection";
import StatsBar from "@/components/sections/StatsBar";
import SermonFeature from "@/components/sections/SermonFeature";
import MinistriesScroll from "@/components/sections/MinistriesScroll";
import EventsSection from "@/components/sections/EventsSection";
import TestimonialsSlider from "@/components/sections/TestimonialsSlider";
import NewsletterSection from "@/components/sections/NewsletterSection";

export default function Home() {
  return (
    <>
      <Hero />
      <QuickInfo />
      <WelcomeSection />
      <StatsBar />
      <SermonFeature />
      <MinistriesScroll />
      <EventsSection />
      <TestimonialsSlider />
      <NewsletterSection />
    </>
  );
}
