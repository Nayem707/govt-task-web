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
    <section className="border-ink-100 mt-10 rounded-3xl border bg-white p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-amber-100 text-amber-700">
          <ClockIcon className="h-5 w-5" aria-hidden="true" />
        </span>
        <h2 className="text-ink-900 text-xl font-extrabold">গুরুত্বপূর্ণ তথ্য</h2>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {deliveryNotes.map(({ title, body }, index) => {
          const visual = deliveryIcons[index];
          const Icon = visual.icon;

          return (
            <article
              key={title}
              className="border-ink-100 bg-ink-100/40 rounded-2xl border p-4"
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

      <div className="bg-brand-50 ring-brand-700/10 mt-6 rounded-2xl p-5 ring-1">
        <div className="flex items-start gap-3">
          <span className="bg-brand-100 text-brand-700 grid h-10 w-10 shrink-0 place-items-center rounded-xl">
            <ShieldCheckIcon className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-ink-900 font-bold">
              অনাপত্তি সনদ (এনওসি) অথবা অবসর-উত্তর ছুটির (পিআরএল) কাগজপত্রসহ
              সরকারি কর্মচারীদের জন্য
            </h3>
            <ul className="mt-3 space-y-2">
              {govEmployeeNotes.map((item, index) => (
                <li key={item} className="text-ink-700 flex gap-2 text-sm">
                  <span className="text-brand-800 font-semibold">
                    {["ক", "খ"][index]}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
