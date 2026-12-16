import GovernmentMasthead from "./GovernmentMasthead.jsx";
import PortalNavigation from "./PortalNavigation.jsx";

export default function Header({ compact = false }) {
  if (compact) return <GovernmentMasthead compact />;

  return (
    <header className="border-ink-100 sticky top-0 z-40 border-b bg-white/90 backdrop-blur">
      <GovernmentMasthead />
      <PortalNavigation />
    </header>
  );
}
