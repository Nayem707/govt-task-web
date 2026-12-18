export default function PageHero({
  eyebrow,
  title,
  description,
  meta,
  imageSrc = "/images/passports.webp",
  imageAlt = "বাংলাদেশ ই-পাসপোর্ট",
  backgroundImage = "/images/page-hero-bangladesh.webp",
  titleClassName = "bg-gradient-to-r from-[#006a4e] via-[#065f46] to-[#022c22] bg-clip-text text-transparent",
}) {
  return (
    <div className="relative isolate overflow-hidden border-b border-emerald-200/20 bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/50 py-8 sm:py-10 md:py-12 lg:py-14">
      {/* Background Image */}
      {backgroundImage ? (
        <picture className="pointer-events-none absolute inset-0">
          <source
            media="(max-width: 1023px)"
            srcSet="/images/hero-bangladesh-background.webp"
          />
          <img
            src={backgroundImage}
            alt=""
            aria-hidden="true"
            width={1600}
            height={225}
            className="h-full w-full object-contain object-bottom opacity-25 sm:opacity-35 lg:object-cover lg:object-center lg:opacity-50"
            loading="eager"
            decoding="async"
          />
        </picture>
      ) : null}

      {/* নিচ থেকে উপরে স্মুথ গ্রেডিয়েন্ট ওভারলে (লেখা স্পষ্ট রাখার জন্য) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white via-white/40 to-emerald-50/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-20 h-72 w-72 rounded-full bg-emerald-400/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -bottom-24 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
          {/* Left content column */}
          <div className="flex min-w-0 flex-col justify-center text-center lg:text-left">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 lg:justify-start">
              <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-emerald-200/80 bg-white/80 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#064e3b] shadow-sm shadow-emerald-950/5 backdrop-blur-md sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-xs">
                <img
                  src="/images/logo-left-sm.png"
                  alt=""
                  className="h-4 w-4 shrink-0 object-contain sm:h-5 sm:w-5"
                />
                <span className="truncate">
                  বাংলাদেশ সরকার <span className="text-amber-600">•</span>{" "}
                  সরকারি ই-পাসপোর্ট পোর্টাল
                </span>
              </span>

              {eyebrow ? (
                <span className="inline-flex max-w-full items-center gap-1.5 truncate rounded-full border border-amber-200/80 bg-amber-50/80 px-3 py-1 text-[11px] font-semibold tracking-wide text-amber-800 shadow-sm backdrop-blur-md sm:px-3.5 sm:py-1.5 sm:text-xs">
                  {eyebrow}
                </span>
              ) : null}
            </div>

            <h1
              className={`mx-auto mt-3.5 max-w-3xl text-2xl leading-tight font-extrabold tracking-tight sm:mt-4 sm:text-3xl md:text-4xl lg:mx-0 lg:text-5xl ${titleClassName}`}
            >
              {title}
            </h1>

            {description ? (
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:mt-4 sm:text-base lg:mx-0 lg:text-lg">
                {description}
              </p>
            ) : null}

            {meta ? (
              <p className="mx-auto mt-4 inline-flex w-fit max-w-full items-center gap-2 truncate rounded-full border border-emerald-200/80 bg-emerald-50/80 px-3 py-1.5 text-xs font-medium text-[#065f46] shadow-sm backdrop-blur-md sm:mt-5 sm:px-3.5 sm:text-sm lg:mx-0">
                <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-[#006a4e] shadow-[0_0_8px_rgba(0,106,78,0.6)]" />
                <span className="truncate">{meta}</span>
              </p>
            ) : null}
          </div>

          {/* Right illustration column */}
          <div className="relative flex items-center justify-center lg:justify-end">
            {/* Subtle ambient glow matching passport brand */}
            <div className="pointer-events-none absolute inset-0 scale-75 rounded-full bg-gradient-to-tr from-[#006a4e]/20 to-amber-300/15 blur-3xl" />

            <img
              src={imageSrc}
              alt={imageAlt}
              className="relative z-10 block h-auto w-full max-w-[210px] object-contain object-center drop-shadow-[0_18px_28px_rgba(6,78,59,0.2)] transition-transform duration-300 hover:-translate-y-1 sm:max-w-[270px] md:max-w-[330px] lg:max-w-[400px]"
              loading="eager"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
