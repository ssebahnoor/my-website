import Hero from "@/Components/HeroSection/Hero";
import Services from "@/Components/Services/Services";
import EventsSection from "@/Components/EventsSection/EventsSection"; 
import NewsSection from "@/Components/NewsSection/NewsSection";
import TrainingSection from "@/Components/TrainingSection/TrainingSection";
export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <EventsSection />
      <NewsSection />
      <TrainingSection />
      


    </main>
  );
}