import Hero from "../components/Hero";
import Clients from "../components/Clients";
import ServicesSection from "../components/ServicesSection";
import FAQ from "../components/FAQ"

export default function Home() {
  return (
    <>
      <Hero />
      <Clients />
      <ServicesSection />
      <FAQ/>
    </>
  );
}