import { OFFICIAL } from "../constants";
import FadeIn from "./FadeIn.jsx";

export default function HelpSection() {
  return (
    <section
      id="help"
      className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:py-20"
    >
      <FadeIn className="from-brand-700 to-brand-600 grid items-center gap-6 rounded-3xl bg-gradient-to-r p-8 text-white sm:p-12 md:grid-cols-[1fr_auto]">
        <div>
          <h2 className="text-2xl font-extrabold sm:text-3xl">
            আবেদন করতে সহায়তা প্রয়োজন?
          </h2>
          <p className="text-brand-100 mt-2 max-w-xl">
            সরকারি পোর্টালে হেল্পলাইন নম্বর, অফিসের ঠিকানা ও সহায়তার বিকল্পগুলো
            দেখুন।
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={OFFICIAL}
            target="_blank"
            rel="noopener"
            className="text-brand-800 hover:bg-brand-50 rounded-xl bg-white px-6 py-3 text-center font-semibold"
          >
            যোগাযোগ ও সহায়তা
          </a>
          <a
            href="/#faq"
            className="rounded-xl border border-white/40 px-6 py-3 text-center font-semibold hover:bg-white/10"
          >
            সাধারণ জিজ্ঞাসা পড়ুন
          </a>
        </div>
      </FadeIn>
    </section>
  );
}
