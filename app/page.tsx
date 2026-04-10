import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { IntroSection } from "@/components/intro";
import { MottoSection } from "@/components/motto";
import { PillarsSection } from "@/components/pillars";
import { AboutSection } from "@/components/about";
import { PartnersSection } from "@/components/partners";
import { CtaSection } from "@/components/cta";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Nav />
      <Hero />
      <Marquee />
      <IntroSection />
      <MottoSection />
      <PillarsSection />
      <AboutSection />
      <PartnersSection />
      <CtaSection />
      <Footer />
    </main>
  );
}
