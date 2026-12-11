import { Link } from 'react-router'
import OfficialCta from '../shared/OfficialCta.jsx'
import PageHero from '../shared/PageHero.jsx'
import {
  formInstructions,
  formSource,
  goNocInstructions,
  goNocSource,
} from './content.js'

function InstructionItem({ index, item }) {
  const text = typeof item === 'string' ? item : item.text
  const sub = typeof item === 'string' ? null : item.sub

  return (
    <li className="rounded-2xl border border-ink-100 bg-white p-4 sm:p-5">
      <div className="flex gap-3 sm:gap-4">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-800 text-sm font-bold text-white">
          {index}
        </span>
        <div className="min-w-0 flex-1">
          <p className="leading-relaxed text-ink-800">{text}</p>
          {sub ? (
            <ul className="mt-3 space-y-2 border-l-2 border-brand-200 pl-4">
              {sub.map((line) => (
                <li key={line} className="text-sm leading-relaxed text-ink-600">
                  {line}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </li>
  )
}

function SourceBox({ lines }) {
  const items = Array.isArray(lines) ? lines : [lines]

  return (
    <div className="mt-6 rounded-2xl bg-ink-100/70 p-4 text-sm text-ink-600 sm:p-5">
      <p className="font-semibold text-ink-800">তথ্য সূত্রঃ</p>
      <div className="mt-2 space-y-1 leading-relaxed">
        {items.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </div>
  )
}

export default function Instructions() {
  return (
    <main>
      <PageHero
        eyebrow="INSTRUCTIONS"
        title="ই-পাসপোর্ট ফরম পূরণের নির্দেশাবলী"
        description="Home / Instructions — আবেদনের আগে এই নির্দেশাবলী ভালোভাবে পড়ে নিন।"
        meta="Last updated: 10 December 2026"
      />

      <div className="mx-auto max-w-4xl px-4 py-10 sm:py-14">
        <nav className="mb-8 text-sm text-ink-500">
          <Link to="/" className="hover:text-brand-800">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="font-medium text-ink-800">Instructions</span>
        </nav>

        <section>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">
              ই-পাসপোর্ট ফরম পূরণের নির্দেশাবলী
            </h2>
            <p className="text-sm text-ink-500">Last updated: 10 December 2026</p>
          </div>

          <ol className="mt-8 space-y-3">
            {formInstructions.map((item, index) => (
              <InstructionItem key={index} index={index + 1} item={item} />
            ))}
          </ol>

          <SourceBox lines={formSource} />
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">
            জিও এবং এনওসি এর ভিত্তিতে অফিশিয়াল/সাধারণ পাসপোর্ট ইস্যু প্রসঙ্গে
          </h2>
          <p className="mt-2 text-ink-600">
            সরকারি আদেশ (GO) ও অনাপত্তি সনদ (NOC) অনুযায়ী অফিসিয়াল/সাধারণ পাসপোর্ট ইস্যুর নির্দেশনা।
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
            body="এই পেজটি একটি আনঅফিশিয়াল ডিজাইন কনসেপ্ট। সর্বশেষ নির্দেশনা ও আবেদন প্রক্রিয়া epassport.gov.bd এ যাচাই করুন।"
            button="Open official portal"
          />
        </div>
      </div>
    </main>
  )
}
