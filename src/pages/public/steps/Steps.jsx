import { HowItWorksSection } from "../landing/components";
import PageHero from "../shared/PageHero.jsx";

export default function Steps() {
  return (
    <main>
      <PageHero
        eyebrow="APPLICATION GUIDE"
        title="How to apply for an e-Passport"
        description="Follow these five steps, from online registration through passport collection."
        // imageSrc="/images/passport-steps-header.png"
        // imageAlt="Five-step Bangladesh e-Passport application process"
      />
      <HowItWorksSection showHeader={false} />
    </main>
  );
}
