import { HowItWorksSection } from "../landing/components";
import PageHero from "../shared/PageHero.jsx";

export default function Steps() {
  return (
    <main>
      <PageHero
        eyebrow="আবেদন নির্দেশিকা"
        title="ই-পাসপোর্টের জন্য কীভাবে আবেদন করবেন"
        description="অনলাইনে নিবন্ধন থেকে পাসপোর্ট সংগ্রহ পর্যন্ত এই পাঁচটি ধাপ অনুসরণ করুন।"
        // imageSrc="/images/passport-steps-header.png"
        // imageAlt="বাংলাদেশ ই-পাসপোর্ট আবেদনের পাঁচটি ধাপ"
      />
      <HowItWorksSection showHeader={false} />
    </main>
  );
}
