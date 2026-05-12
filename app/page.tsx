import { Hero } from "@/sections/Hero";
import { Clients } from "@/sections/Clients";
import { Testimonials } from "@/sections/Testimonials";
import { HowWeWork } from "@/sections/HowWeWork";
import { Services } from "@/sections/Services";
import { Stats } from "@/sections/Stats";
import { Founder } from "@/sections/Founder";
import { Milestones } from "@/sections/Milestones";
import { Portfolio } from "@/sections/Portfolio";
import { Footer } from "@/sections/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <Clients />
      <Testimonials />
      <HowWeWork />
      <Services />
      <Stats />
      <Founder />
      <Milestones />
      <Portfolio />
      <Footer />
    </>
  );
}
