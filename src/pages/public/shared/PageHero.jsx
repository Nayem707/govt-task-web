export default function PageHero({
  eyebrow,
  title,
  description,
  meta,
  imageSrc = "/images/passports.png",
  imageAlt = "Bangladesh e-Passport",
  backgroundImage = "/images/home-hero-bangladesh.jpeg",
}) {
  return (
    <div className="relative isolate overflow-hidden py-0.5 sm:py-1 md:py-6 lg:py-10">
      {backgroundImage ? (
        <img
          src={backgroundImage}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          loading="eager"
          decoding="async"
        />
      ) : null}

      {/* নিচ থেকে উপরে গ্রেডিয়েন্ট: নিচে কালো, মাঝে হালকা কালো এবং উপরে স্বচ্ছ */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 via-black/10 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          {/* Left content column */}
          <div className="flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white bg-emerald-100/35 px-3 py-1.5 text-xs font-semibold tracking-wide text-emerald-800 backdrop-blur-sm">
                <img
                  src="/images/logo-left-sm.png"
                  alt=""
                  className="h-5 w-5 object-contain"
                />
                বাংলাদেশ সরকার <span className="text-emerald-900">•</span>{" "}
                Official e-Passport Portal
              </span>
              {eyebrow ? (
                <span className="inline-flex items-center gap-2 rounded-full border border-white bg-emerald-100/35 px-3 py-1.5 text-xs font-semibold tracking-wide text-emerald-800 backdrop-blur-sm">
                  {eyebrow}
                </span>
              ) : null}
            </div>
            <h1 className="mt-3 max-w-3xl text-3xl leading-tight font-extrabold tracking-tight text-white [text-shadow:-1px_-1px_0_#065f46,1px_-1px_0_#065f46,-1px_1px_0_#065f46,1px_1px_0_#065f46] sm:text-4xl md:text-5xl">
              {title}
            </h1>

            {description ? (
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-gray-500">
                {description}
              </p>
            ) : null}

            {meta ? (
              <p className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-black/50 px-3 py-1.5 text-sm font-medium text-gray-200 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                {meta}
              </p>
            ) : null}
          </div>

          {/* Right illustration column */}
          <div className="relative flex justify-center lg:justify-end">
            {/* Subtle background glow */}
            <div className="pointer-events-none absolute inset-0 scale-75 rounded-full bg-green-500/10 blur-3xl" />

            <img
              src={imageSrc}
              alt={imageAlt}
              className="relative z-10 h-auto w-full max-w-[340px] object-contain drop-shadow-md sm:max-w-[380px] lg:max-w-[420px]"
              loading="eager"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
