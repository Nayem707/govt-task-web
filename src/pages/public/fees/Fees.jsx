import {
  ArrowRightIcon,
  BuildingOffice2Icon,
  GlobeAltIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import { PageBreadcrumb } from "../../../components/ui";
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
        titleClassName="bg-gradient-to-r from-emerald-700 via-teal-600 to-sky-700 bg-clip-text text-transparent"
        // imageSrc="/images/passport-fees-header.png"
        // imageAlt="e-Passport fees, payment methods, delivery times, and passport page options"
      />

      <div className="mx-auto max-w-5xl px-4 py-10 sm:py-14">
        <PageBreadcrumb current="পাসপোর্ট ফি" />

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
