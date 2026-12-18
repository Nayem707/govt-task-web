import { lazy, Suspense, useEffect } from "react";
import HeroSection from "./components/HeroSection.jsx";
import ServicesSection from "./components/ServicesSection.jsx";
import SuperExpressdelivery from "./components/SuperExpressdelivery.jsx";

const HowItWorksSection = lazy(() => import("./components/HowItWorksSection.jsx"));
const DocumentsNoticesSection = lazy(
  () => import("./components/DocumentsNoticesSection.jsx"),
);
const FaqSection = lazy(() => import("./components/FaqSection.jsx"));

function BelowFoldFallback({ minHeight }) {
  return (
    <div
      className="mx-auto max-w-7xl px-4"
      style={{ minHeight }}
      aria-hidden="true"
    />
  );
}

export default function Landing() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return undefined;

    document.documentElement.classList.add("scroll-smooth");
    return () => document.documentElement.classList.remove("scroll-smooth");
  }, []);

  return (
    <main id="top">
      <HeroSection />
      <ServicesSection />
      <Suspense fallback={<BelowFoldFallback minHeight="48rem" />}>
        <HowItWorksSection />
      </Suspense>
      <SuperExpressdelivery />
      <Suspense fallback={<BelowFoldFallback minHeight="36rem" />}>
        <DocumentsNoticesSection />
      </Suspense>
      <Suspense fallback={<BelowFoldFallback minHeight="24rem" />}>
        <FaqSection />
      </Suspense>
    </main>
  );
}
