import { useEffect } from "react";
import {
  DocumentsNoticesSection,
  FaqSection,
  HelpSection,
  HeroSection,
  HowItWorksSection,
  ServicesSection,
} from "./components";
import SuperExpressdelivery from "./components/SuperExpressdelivery";

export default function Landing() {
  useEffect(() => {
    document.documentElement.classList.add("scroll-smooth");
    return () => document.documentElement.classList.remove("scroll-smooth");
  }, []);

  return (
    <main id="top">
      <HeroSection />
      <ServicesSection />
      <HowItWorksSection />
      <SuperExpressdelivery />
      <DocumentsNoticesSection />
      <FaqSection />
      {/* <HelpSection /> */}
    </main>
  );
}
