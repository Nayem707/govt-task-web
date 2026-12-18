import { Link } from "react-router";
import { OFFICIAL } from "../landing/constants";
import { ChevronRight } from "../landing/icons";

export default function OfficialCta({
  title = "Continue on the official portal",
  body = "This is an unofficial design concept. All applications and status checks happen on epassport.gov.bd.",
  button = "Open official portal",
  to,
  icon: Icon = ChevronRight,
}) {
  const CtaLink = to ? Link : "a";
  const linkProps = to
    ? { to }
    : { href: OFFICIAL, target: "_blank", rel: "noopener noreferrer" };

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#006a4e] via-[#065f46] to-[#022c22] p-6 text-white shadow-xl ring-1 shadow-emerald-950/20 ring-white/10 sm:p-10">
      {/* Decorative Ambient Glows */}
      <div
        className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-emerald-400/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-amber-400/15 blur-3xl"
        aria-hidden="true"
      />
      {/* Subtle Dot Grid Pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "radial-gradient(circle, #a7f3d0 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
        {/* Text Content */}
        <div className="max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-white/10 px-3 py-1 text-xs font-medium text-emerald-100 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
            Official Verification
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {title}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-emerald-100/90 sm:text-base">
            {body}
          </p>
        </div>

        {/* Modern CTA Button */}
        <div className="shrink-0">
          <CtaLink
            {...linkProps}
            className="group inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-white to-emerald-50 px-6 py-3.5 text-sm font-bold text-[#064e3b] shadow-lg shadow-emerald-950/25 transition-all duration-200 hover:-translate-y-0.5 hover:from-amber-50 hover:to-white hover:shadow-xl focus:ring-2 focus:ring-amber-300 focus:ring-offset-2 focus:ring-offset-[#065f46] focus:outline-none active:translate-y-0 sm:w-auto"
          >
            <span>{button}</span>
            <Icon
              className="h-4 w-4 text-[#006a4e] transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </CtaLink>
        </div>
      </div>
    </div>
  );
}
