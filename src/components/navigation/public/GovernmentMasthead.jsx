export default function GovernmentMasthead() {
  return (
    <div className="bg-brand-800 text-white">
      <div className="mx-auto flex h-16 min-h-16 max-w-7xl items-center justify-between gap-3 px-2 sm:min-h-[50px]">
        <div className="flex items-center">
          <img
            src="/images/logo-left-sm.png"
            alt="বাংলাদেশের জাতীয় প্রতীক"
            className="h-10 w-10 shrink-0 object-contain p-2 sm:h-16 sm:w-16"
          />
          <p className="text-[11px] leading-tight font-bold sm:text-sm">
            গণপ্রজাতন্ত্রী
            <br />
            বাংলাদেশ সরকার
          </p>
        </div>
        <div className="flex items-center">
          <p className="text-right text-[11px] leading-tight font-bold sm:text-sm">
            ইমিগ্রেশন ও
            <br />
            পাসপোর্ট অধিদপ্তর
          </p>
          <img
            src="/images/logo-right-sm.png"
            alt="ইমিগ্রেশন ও পাসপোর্ট অধিদপ্তরের প্রতীক"
            className="h-10 w-10 shrink-0 object-contain p-1 sm:h-14 sm:w-14"
          />
        </div>
      </div>
    </div>
  );
}
