export default function PageHero({
  eyebrow,
  title,
  description,
  meta,
  imageSrc = "/images/passports.webp",
  imageAlt = "বাংলাদেশ ই-পাসপোর্ট",
  backgroundImage = "/images/page-hero-bangladesh.webp",
  titleClassName = "text-emerald-800",
}) {
  return (
    <div className="relative isolate overflow-hidden py-4 sm:py-6 md:py-5 lg:py-8">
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
            className="h-full w-full object-cover object-center opacity-25 sm:opacity-35 md:opacity-45 lg:opacity-60"
            loading="eager"
            decoding="async"
          />
        </picture>
      ) : null}

      {/* নিচ থেকে উপরে গ্রেডিয়েন্ট */}
      <div aria-hidden="true" className="pointer-events-none absolute" />

      <div className="relative mx-auto w-full max-w-7xl px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="grid items-center gap-4 sm:gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
          {/* Left content column */}
          <div className="flex min-w-0 flex-col justify-center text-center lg:text-left">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 lg:justify-start">
              <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-white bg-emerald-100/35 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-emerald-800 backdrop-blur-sm sm:gap-2 sm:px-3 sm:py-1.5 sm:text-xs">
                <img
                  src="/images/logo-left-sm.png"
                  alt=""
                  className="h-4 w-4 shrink-0 object-contain sm:h-5 sm:w-5"
                />
                <span className="truncate">
                  বাংলাদেশ সরকার <span className="text-emerald-900">•</span>{" "}
                  সরকারি ই-পাসপোর্ট পোর্টাল
                </span>
              </span>
              {eyebrow ? (
                <span className="inline-flex max-w-full items-center gap-1.5 truncate rounded-full border border-white bg-emerald-100/35 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-emerald-800 backdrop-blur-sm sm:gap-2 sm:px-3 sm:py-1.5 sm:text-xs">
                  {eyebrow}
                </span>
              ) : null}
            </div>

            <h1 className={`mx-auto mt-2 max-w-3xl text-2xl leading-tight font-extrabold tracking-tight sm:mt-3 sm:text-3xl md:text-4xl lg:mx-0 lg:text-5xl ${titleClassName}`}>
              {title}
            </h1>

            {description ? (
              <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-gray-500 sm:mt-4 sm:text-base lg:mx-0 lg:text-lg">
                {description}
              </p>
            ) : null}

            {meta ? (
              <p className="mx-auto mt-3 inline-flex w-fit max-w-full items-center gap-2 truncate rounded-full border border-white bg-emerald-200/10 px-2.5 py-1 text-xs font-medium text-emerald-700 backdrop-blur-sm sm:mt-4 sm:px-3 sm:py-1.5 sm:text-sm lg:mx-0">
                <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-emerald-400" />
                <span className="truncate">{meta}</span>
              </p>
            ) : null}
          </div>

          {/* Right illustration column */}
          <div className="relative flex items-center justify-center lg:justify-end">
            {/* Subtle background glow */}
            <div className="pointer-events-none absolute inset-0 scale-75 rounded-full bg-green-500/10 blur-3xl" />

            <img
              src={imageSrc}
              alt={imageAlt}
              className="relative z-10 block h-auto w-full max-w-[200px] object-contain object-center drop-shadow-md sm:max-w-[260px] md:max-w-[320px] lg:max-w-[400px]"
              loading="eager"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
