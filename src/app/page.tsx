import About from "@/components/LandingPage/About";
import CTASection from "@/components/LandingPage/CTASection";
import Experience from "@/components/LandingPage/Experience";
import Footer from "@/components/LandingPage/Footer";
import Hero from "@/components/LandingPage/Hero";
import Portfolio from "@/components/LandingPage/Portfolio";
import Service from "@/components/LandingPage/Service";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Experience />
      <Service />
      <Portfolio />
      <CTASection />
      <Footer />
    </main>
  );
}
