import {
  BuildingOffice2Icon,
  ClockIcon,
  CreditCardIcon,
  GlobeAltIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";

export default function FeeTableSection({ title, groups, icon: Icon, tone }) {
  return (
    <section className="mt-12">
      <div className="flex items-start gap-3">
        <span
          className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${tone}`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <h2 className="text-ink-900 text-xl font-extrabold tracking-tight sm:text-2xl">
          {title}
        </h2>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {groups.map((group) => (
          <article
            key={group.title}
            className="border-ink-100 overflow-hidden rounded-3xl border bg-white"
          >
            <div className="border-ink-100 bg-ink-100/50 flex items-center gap-3 border-b px-5 py-4">
              <span className="text-brand-700 ring-ink-100 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white ring-1">
                <CreditCardIcon className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="text-ink-900 font-bold">{group.title}</h3>
            </div>
            <ul className="divide-ink-100 divide-y">
              {group.rows.map(([label, amount]) => (
                <li
                  key={label}
                  className="flex items-center justify-between gap-4 px-5 py-3.5"
                >
                  <span className="text-ink-600 inline-flex items-center gap-2 text-sm">
                    <ClockIcon
                      className="text-ink-300 h-4 w-4"
                      aria-hidden="true"
                    />
                    {label}
                  </span>
                  <span className="text-brand-800 shrink-0 text-sm font-bold">
                    {amount}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
