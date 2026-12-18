/**
 * @param {{ compact?: boolean }} props
 * compact — denser bar for dashboard shells (UserLayout). Default matches public site.
 */
export default function GovernmentMasthead({ compact = false }) {
  return (
    <div
      className={
        compact
          ? 'bg-brand-800 flex h-full items-center text-white'
          : 'bg-brand-800 text-white'
      }
    >
      <div
        className={
          compact
            ? 'mx-auto flex h-full w-full max-w-7xl items-center justify-between gap-3 px-3 sm:px-4'
            : 'mx-auto flex h-16 min-h-16 max-w-7xl items-center justify-between gap-3 px-2 sm:min-h-[50px]'
        }
      >
        <div className="flex items-center">
          <img
            src="/images/logo-left-sm.png"
            alt="বাংলাদেশের জাতীয় প্রতীক"
            className={
              compact
                ? 'h-9 w-9 shrink-0 object-contain p-1 sm:h-10 sm:w-10'
                : 'h-10 w-10 shrink-0 object-contain p-2 sm:h-16 sm:w-16'
            }
          />
          <p
            className={
              compact
                ? 'text-[10px] leading-tight font-bold sm:text-xs'
                : 'text-[11px] leading-tight font-bold sm:text-sm'
            }
          >
            গণপ্রজাতন্ত্রী
            <br />
            বাংলাদেশ সরকার
          </p>
        </div>
        <div className="flex items-center">
          <p
            className={
              compact
                ? 'text-right text-[10px] leading-tight font-bold sm:text-xs'
                : 'text-right text-[11px] leading-tight font-bold sm:text-sm'
            }
          >
            ইমিগ্রেশন ও
            <br />
            পাসপোর্ট অধিদপ্তর
          </p>
          <img
            src="/images/logo-right-sm.png"
            alt="ইমিগ্রেশন ও পাসপোর্ট অধিদপ্তরের প্রতীক"
            className={
              compact
                ? 'h-9 w-9 shrink-0 object-contain p-1 sm:h-10 sm:w-10'
                : 'h-10 w-10 shrink-0 object-contain p-1 sm:h-14 sm:w-14'
            }
          />
        </div>
      </div>
    </div>
  )
}
