export default function GovernmentMasthead() {
  return (
    <div className="bg-brand-800 text-white">
      <div className="mx-auto flex h-16 min-h-20 max-w-7xl items-center justify-between gap-3 px-2 sm:min-h-[50px]">
        <div className="flex items-center">
          <img
            src="/images/logo-left-sm.png"
            alt="Bangladesh national emblem"
            className="h-10 w-10 shrink-0 object-contain p-2 sm:h-16 sm:w-16"
          />
          <p className="text-[11px] leading-tight font-bold sm:text-sm">
            Government of the
            <br />
            People&apos;s Republic of Bangladesh
          </p>
        </div>
        <div className="flex items-center">
          <p className="text-right text-[11px] leading-tight font-bold sm:text-sm">
            Department of
            <br />
            Immigration &amp; Passports
          </p>
          <img
            src="/images/logo-right-sm.png"
            alt="Department of Immigration and Passports emblem"
            className="h-10 w-10 shrink-0 object-contain p-1 sm:h-14 sm:w-14"
          />
        </div>
      </div>
    </div>
  );
}
