import {
  BoltIcon,
  ClockIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline";
import { deliveryNotes, govEmployeeNotes } from "../content.js";

const deliveryIcons = [
  { icon: ClockIcon, tone: "bg-sky-100 text-sky-700" },
  { icon: BoltIcon, tone: "bg-amber-100 text-amber-700" },
  { icon: BoltIcon, tone: "bg-rose-100 text-rose-700" },
];

export default function ImportantInfoSection() {
  return (
    <section className="relative isolate mt-10 overflow-hidden rounded-3xl border border-white/80 bg-gradient-to-br from-emerald-50 via-white to-amber-50 p-6 shadow shadow-emerald-950/10 backdrop-blur-xl sm:p-8">
      <div
        aria-hidden="true"
        className="bg-brand-200/30 pointer-events-none absolute -top-20 right-0 h-48 w-48 rounded-full blur-3xl"
      />
      <div
        aria-hidden="true"
        className="bg-brand-200/30 pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full blur-3xl"
      />

      <div className="relative">
        <div className="flex items-start gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/80 bg-white/70 text-amber-700 shadow-sm backdrop-blur-sm">
            <ClockIcon className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-ink-900 text-xl font-extrabold">গুরুত্বপূর্ণ তথ্য</h2>
            <p className="text-ink-600 mt-1 text-sm leading-relaxed">
              ডেলিভারির সময়সীমা ও সরকারি কর্মচারীদের জন্য প্রযোজ্য সুবিধা এক নজরে
              দেখুন।
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {deliveryNotes.map(({ title, body }, index) => {
            const visual = deliveryIcons[index];
            const Icon = visual.icon;

            return (
              <article
                key={title}
                className="rounded-2xl border border-white/80 bg-white/70 p-4 shadow-sm backdrop-blur-sm transition hover:shadow-md"
              >
                <span
                  className={`grid h-10 w-10 place-items-center rounded-xl ${visual.tone}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-brand-800 mt-3 font-bold">{title}</h3>
                <p className="text-ink-600 mt-2 text-sm leading-relaxed">
                  {body}
                </p>
              </article>
            );
          })}
        </div>

        <div
          className="ring-brand-700/10 mt-6 rounded-2xl border bg-white/70 p-5 shadow-sm ring-1 backdrop-blur-sm"
          style={{ borderColor: "#a7f3d0" }}
        >
          <div className="flex items-start gap-3">
            <span className="bg-brand-100 text-brand-700 ring-brand-700/10 grid h-10 w-10 shrink-0 place-items-center rounded-xl ring-1">
              <ShieldCheckIcon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-brand-700 text-xs font-semibold tracking-wide">
                সরকারি কর্মচারীদের জন্য
              </p>
              <h3 className="text-ink-900 mt-1 leading-relaxed font-bold">
                অনাপত্তি সনদ (এনওসি) অথবা অবসর-উত্তর ছুটির (পিআরএল) কাগজপত্রসহ
              </h3>
              <ul className="mt-3 space-y-2">
                {govEmployeeNotes.map((item, index) => (
                  <li
                    key={item}
                    className="text-ink-700 flex items-start gap-2 text-sm leading-relaxed"
                  >
                    <span className="bg-brand-50 text-brand-800 mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-xs font-semibold">
                      {["ক", "খ"][index]}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
