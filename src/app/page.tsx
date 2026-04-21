import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import Intro from "@/components/sections/Intro";
import Stats from "@/components/sections/Stats";
import Portfolio from "@/components/sections/Portfolio";
import Services from "@/components/sections/Services";
import Journey from "@/components/sections/Journey";
import Testimonials from "@/components/sections/Testimonials";
import BigCTA from "@/components/sections/BigCTA";
import FAQ from "@/components/sections/FAQ";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Intro />
      <Stats />
      <Portfolio />
      <Services />
      <Journey />
      <Testimonials />
      <BigCTA />
      <FAQ />
    </>
  );
}
