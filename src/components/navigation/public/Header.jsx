import GovernmentMasthead from './GovernmentMasthead.jsx'
import PortalNavigation from './PortalNavigation.jsx'

/**
 * Public header composition.
 * - default: masthead + portal navigation (sticky public chrome)
 * - compact: masthead only, fills parent height (dashboard top bar)
 *
 * PortalNavigation also accepts `compact` for rare standalone use;
 * Header does not nest it in compact mode by design.
 */
export default function Header({ compact = false }) {
  if (compact) {
    return (
      <header className="border-ink-100 h-full border-b bg-white">
        <GovernmentMasthead compact />
      </header>
    )
  }

  return (
    <header className="border-ink-100 sticky top-0 z-40 border-b bg-white/90 backdrop-blur">
      <GovernmentMasthead />
      <PortalNavigation />
    </header>
  )
}
