import { Link } from "react-router";
import {
  ArrowRightIcon,
  BuildingOffice2Icon,
  GlobeAltIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import { OFFICIAL } from "../landing/constants";
import OfficialCta from "../shared/OfficialCta.jsx";
import PageHero from "../shared/PageHero.jsx";
import {
  FeeTableSection,
  ImportantInfoSection,
  PaymentMethodsSection,
} from "./components";
import {
  bangladeshFees,
  missionGeneralFees,
  missionLaborStudentFees,
} from "./content.js";

export default function Fees() {
  return (
    <main>
      <PageHero
        eyebrow="পাসপোর্ট ফি"
        title="পাসপোর্ট ফি ও পরিশোধের পদ্ধতি"
        description="ফি, পরিশোধের মাধ্যম, পাসপোর্ট পাওয়ার সময়সীমা এবং হালনাগাদ ফি তালিকা।"
        meta="সর্বশেষ হালনাগাদ: ১২ জুলাই ২০২৬"
        // imageSrc="/images/passport-fees-header.png"
        // imageAlt="e-Passport fees, payment methods, delivery times, and passport page options"
      />

      <div className="mx-auto max-w-5xl px-4 py-10 sm:py-14">
        <nav className="text-ink-500 mb-8 text-sm">
          <Link to="/" className="hover:text-brand-800">
            হোম
          </Link>
          <span className="mx-2">/</span>
          <span className="text-ink-800 font-medium">পাসপোর্ট ফি</span>
        </nav>

        <PaymentMethodsSection />
        <ImportantInfoSection />

        <FeeTableSection
          title="বাংলাদেশে ই-পাসপোর্টের ফি (১৫% ভ্যাটসহ)"
          groups={bangladeshFees}
          icon={BuildingOffice2Icon}
          tone="bg-emerald-100 text-emerald-700"
        />
        <FeeTableSection
          title="বাংলাদেশ মিশনের সাধারণ আবেদনকারীদের জন্য ই-পাসপোর্ট ফি"
          groups={missionGeneralFees}
          icon={GlobeAltIcon}
          tone="bg-sky-100 text-sky-700"
        />
        <FeeTableSection
          title="বাংলাদেশ মিশনের শ্রমজীবী ও শিক্ষার্থীদের জন্য ই-পাসপোর্ট ফি"
          groups={missionLaborStudentFees}
          icon={UserGroupIcon}
          tone="bg-violet-100 text-violet-700"
        />

        <div className="mt-12">
          <OfficialCta
            title="সরকারি পোর্টালে ফি নিশ্চিত করুন"
            body="ফি ও পরিশোধের মাধ্যম পরিবর্তিত হতে পারে। টাকা জমা দেওয়ার আগে হালনাগাদ তালিকা যাচাই করুন।"
            button="সরকারি ফি-সংক্রান্ত তথ্য দেখুন"
            icon={ArrowRightIcon}
          />
        </div>
      </div>
    </main>
  );
}
