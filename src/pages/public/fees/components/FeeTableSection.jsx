import { ClockIcon, CreditCardIcon } from "@heroicons/react/24/outline";

const cardThemes = [
  {
    borderColor: "#fde68a",
    headerBackground: "#b45309",
    iconBackground: "#92400e",
    contentBackground: "#fffbeb",
    separatorColor: "#fde68a",
    labelColor: "#451a03",
    clockColor: "#b45309",
    amountColor: "#451a03",
  },
  {
    borderColor: "#a7f3d0",
    headerBackground: "#065f46",
    iconBackground: "#064e3b",
    contentBackground: "#ecfdf5",
    separatorColor: "#a7f3d0",
    labelColor: "#064e3b",
    clockColor: "#047857",
    amountColor: "#064e3b",
  },
  {
    borderColor: "#bfdbfe",
    headerBackground: "#1e40af",
    iconBackground: "#1e3a8a",
    contentBackground: "#eff6ff",
    separatorColor: "#bfdbfe",
    labelColor: "#172554",
    clockColor: "#1d4ed8",
    amountColor: "#172554",
  },
  {
    borderColor: "#ddd6fe",
    headerBackground: "#5b21b6",
    iconBackground: "#4c1d95",
    contentBackground: "#f5f3ff",
    separatorColor: "#ddd6fe",
    labelColor: "#2e1065",
    clockColor: "#6d28d9",
    amountColor: "#2e1065",
  },
];

export default function FeeTableSection({ title, groups, icon: Icon, tone }) {
  return (
    <section className="mt-12">
      <div className="flex items-start gap-3">
        <span
          className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${tone}`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <h2 className="bg-gradient-to-r from-emerald-700 via-teal-600 to-sky-700 bg-clip-text text-xl font-extrabold tracking-tight text-transparent sm:text-2xl">
          {title}
        </h2>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {groups.map((group, index) => {
          const theme = cardThemes[index % cardThemes.length];

          return (
            <article
              key={group.title}
              className="overflow-hidden rounded-3xl border"
              style={{ borderColor: theme.borderColor }}
            >
              <div
                className="flex items-center gap-3 border-b border-white/20 px-5 py-4 text-white"
                style={{ backgroundColor: theme.headerBackground }}
              >
                <span
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-white"
                  style={{ backgroundColor: theme.iconBackground }}
                >
                  <CreditCardIcon className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="font-bold">{group.title}</h3>
              </div>
              <ul
                className="divide-y"
                style={{
                  backgroundColor: theme.contentBackground,
                  color: theme.separatorColor,
                }}
              >
                {group.rows.map(([label, amount]) => (
                  <li
                    key={label}
                    className="flex items-center justify-between gap-4 px-5 py-3.5"
                  >
                    <span
                      className="inline-flex items-center gap-2 text-sm"
                      style={{ color: theme.labelColor }}
                    >
                      <ClockIcon
                        className="h-4 w-4"
                        style={{ color: theme.clockColor }}
                        aria-hidden="true"
                      />
                      {label}
                    </span>
                    <span
                      className="shrink-0 text-sm font-bold"
                      style={{ color: theme.amountColor }}
                    >
                      {amount}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
