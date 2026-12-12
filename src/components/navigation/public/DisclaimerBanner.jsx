import { OFFICIAL } from "../../../pages/public/landing/constants";

export default function DisclaimerBanner() {
  return (
    <div className="bg-amber-100 text-xs text-amber-900 sm:text-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-2 px-4 py-2 text-center">
        <strong>Unofficial design concept.</strong>
        <span>
          Not the government website. All actions open the official portal.
        </span>
        <a
          href={OFFICIAL}
          target="_blank"
          rel="noopener"
          className="font-semibold underline"
        >
          Go to official site →
        </a>
      </div>
    </div>
  );
}
