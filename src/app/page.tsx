import { FloatingContact } from "@/components/layout/FloatingContact";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Collections } from "@/components/sections/Collections";
import { Contact } from "@/components/sections/Contact";
import { Feature } from "@/components/sections/Feature";
import { Gallery } from "@/components/sections/Gallery";
import { HeroJourney } from "@/components/sections/HeroJourney";
import { Materials } from "@/components/sections/Materials";
import { Pledge } from "@/components/sections/Pledge";
import { Watches } from "@/components/sections/Watches";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroJourney />
        <Collections />
        <Feature />
        <Materials />
        <Watches />
        <Pledge />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <FloatingContact />
    </>
  );
}
