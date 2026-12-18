import { Link } from "react-router";
import { OFFICIAL } from "../../../pages/public/landing/constants";
import { GlobeIcon, Svg } from "../../../pages/public/landing/icons";

export default function DisclaimerBanner() {
  return (
    <div className="bg-amber-100 text-xs text-amber-900 sm:text-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-2 px-4 py-2 sm:justify-between">
        <div className="flex flex-wrap items-center justify-center gap-x-2 text-center sm:justify-start">
          <strong>অনানুষ্ঠানিক নকশার নমুনা।</strong>
          <span>
            এটি সরকারি ওয়েবসাইট নয়। সব কার্যক্রম সরকারি পোর্টালে নিয়ে যায়।
          </span>
          <a
            href={OFFICIAL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline"
          >
            সরকারি ওয়েবসাইটে যান →
          </a>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-semibold transition hover:bg-amber-200"
            aria-label="ভাষা পরিবর্তন"
          >
            <GlobeIcon className="h-4 w-4" />
            বাংলা
          </button>
          <Link
            to="/login"
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-semibold transition hover:bg-amber-200"
          >
            <Svg className="h-4 w-4">
              <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
              <path d="M10 17l5-5-5-5M15 12H3" />
            </Svg>
            লগ ইন
          </Link>
        </div>
      </div>
    </div>
  );
}
