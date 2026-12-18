import { DisclaimerBanner, Footer, Header } from '../../navigation'

/**
 * Shared public/auth chrome: banner, header, footer art, footer.
 * Keeps PublicLayout and AuthLayout login branch in sync.
 */
export default function EPassportChrome({ children, headerCompact = false }) {
  return (
    <div className="epassport-page text-ink-900 min-h-svh bg-white font-sans antialiased">
      <DisclaimerBanner />
      <Header compact={headerCompact} />
      {children}
      <img
        src="/images/footer_top_bg.webp"
        alt=""
        aria-hidden="true"
        width={1920}
        height={240}
        className="block h-auto w-full"
        loading="lazy"
        decoding="async"
      />
      <Footer />
    </div>
  )
}
