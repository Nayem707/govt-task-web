import { Link } from "react-router";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import OfficialCta from "../shared/OfficialCta.jsx";
import PageHero from "../shared/PageHero.jsx";
import {
  formInstructions,
  formSource,
  goNocInstructions,
  goNocSource,
} from "./content.js";

function InstructionItem({ index, item }) {
  const text = typeof item === "string" ? item : item.text;
  const sub = typeof item === "string" ? null : item.sub;

  return (
    <li className="border-ink-100 rounded-2xl border bg-white p-4 sm:p-5">
      <div className="flex gap-3 sm:gap-4">
        <span className="bg-brand-800 grid h-8 w-8 shrink-0 place-items-center rounded-lg text-sm font-bold text-white">
          {index}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-ink-800 leading-relaxed">{text}</p>
          {sub ? (
            <ul className="border-brand-200 mt-3 space-y-2 border-l-2 pl-4">
              {sub.map((line) => (
                <li key={line} className="text-ink-600 text-sm leading-relaxed">
                  {line}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </li>
  );
}

function SourceBox({ lines }) {
  const items = Array.isArray(lines) ? lines : [lines];

  return (
    <div className="bg-ink-100/70 text-ink-600 mt-6 rounded-2xl p-4 text-sm sm:p-5">
      <p className="text-ink-800 font-semibold">তথ্য সূত্রঃ</p>
      <div className="mt-2 space-y-1 leading-relaxed">
        {items.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </div>
  );
}

export default function Instructions() {
  return (
    <main>
      <PageHero
        eyebrow="নির্দেশাবলী"
        title="ই-পাসপোর্ট ফরম পূরণের নির্দেশাবলী"
        description="আবেদনের আগে নির্দেশাবলীগুলো মনোযোগ দিয়ে পড়ে নিন।"
        meta="সর্বশেষ হালনাগাদ: ১০ ডিসেম্বর ২০২৬"
        // imageSrc="/images/passport-instructions-header.png"
        // imageAlt="বাংলাদেশ ই-পাসপোর্ট আবেদনের নির্দেশনা ও প্রয়োজনীয় কাগজপত্র"
      />

      <div className="mx-auto max-w-4xl px-4 py-10 sm:py-14">
        <nav className="text-ink-500 mb-8 text-sm">
          <Link to="/" className="hover:text-brand-800">
            হোম
          </Link>
          <span className="mx-2">/</span>
          <span className="text-ink-800 font-medium">নির্দেশাবলী</span>
        </nav>

        <section>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-ink-900 text-2xl font-extrabold tracking-tight">
              ই-পাসপোর্ট ফরম পূরণের নির্দেশাবলী
            </h2>
            <p className="text-ink-500 text-sm">
              সর্বশেষ হালনাগাদ: ১০ ডিসেম্বর ২০২৬
            </p>
          </div>

          <ol className="mt-8 space-y-3">
            {formInstructions.map((item, index) => (
              <InstructionItem key={index} index={index + 1} item={item} />
            ))}
          </ol>

          <SourceBox lines={formSource} />
        </section>

        <section className="mt-16">
          <h2 className="text-ink-900 text-2xl font-extrabold tracking-tight">
            সরকারি আদেশ (GO) ও অনাপত্তি সনদের (NOC) ভিত্তিতে অফিসিয়াল/সাধারণ
            পাসপোর্ট ইস্যু
          </h2>
          <p className="text-ink-600 mt-2">
            সরকারি আদেশ (GO) ও অনাপত্তি সনদ (NOC) অনুযায়ী অফিসিয়াল/সাধারণ পাসপোর্ট
            ইস্যুর নির্দেশনা।
          </p>

          <ol className="mt-8 space-y-3">
            {goNocInstructions.map((item, index) => (
              <InstructionItem key={item} index={index + 1} item={item} />
            ))}
          </ol>

          <SourceBox lines={goNocSource} />
        </section>

        <div className="mt-12">
          <OfficialCta
            title="অফিসিয়াল পোর্টালে আবেদন চালিয়ে যান"
            body="এই পেজটি একটি অনানুষ্ঠানিক নকশার নমুনা। সর্বশেষ নির্দেশনা ও আবেদন প্রক্রিয়া epassport.gov.bd-এ যাচাই করুন।"
            button="সরকারি পোর্টাল খুলুন"
            icon={ArrowRightIcon}
          />
        </div>
      </div>
    </main>
  );
}
