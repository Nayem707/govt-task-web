export default function PageHero({
  eyebrow,
  title,
  description,
  meta,
  imageSrc = "/images/passports.png",
  imageAlt = "Bangladesh e-Passport",
}) {
  return (
    <div className="border-ink-100 bg-ink-100/40 overflow-hidden border-b">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          {/* Left content column */}
          <div className="flex flex-col justify-center">
            {eyebrow ? (
              <span className="text-brand-700 text-sm font-bold tracking-wider uppercase">
                {eyebrow}
              </span>
            ) : null}

            <h1 className="text-ink-900 mt-3 max-w-3xl text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl md:text-5xl">
              {title}
            </h1>

            {description ? (
              <p className="text-ink-600 mt-4 max-w-2xl text-lg leading-relaxed">
                {description}
              </p>
            ) : null}

            {meta ? (
              <p className="text-ink-500 border-ink-200/50 mt-4 inline-flex w-fit items-center gap-2 rounded-full border bg-white/60 px-3 py-1.5 text-sm font-medium">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                {meta}
              </p>
            ) : null}
          </div>

          {/* Right illustration column */}
          <div className="relative flex justify-center lg:justify-end">
            {/* Subtle background glow */}
            <div className="pointer-events-none absolute inset-0 scale-75 rounded-full bg-emerald-100/30 blur-3xl" />

            <img
              src={imageSrc}
              alt={imageAlt}
              className="relative z-10 h-auto w-full max-w-[340px] object-contain drop-shadow-sm sm:max-w-[380px] lg:max-w-[420px]"
              loading="eager"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
