import { Link } from "react-router";

export default function PageBreadcrumb({ current, homeLabel = "হোম" }) {
  return (
    <nav className="text-ink-500 mb-4 text-sm md:mb-8" aria-label="Breadcrumb">
      <Link to="/" className="hover:text-brand-800">
        {homeLabel}
      </Link>
      <span className="mx-2" aria-hidden="true">
        /
      </span>
      <span className="text-ink-800 font-medium">{current}</span>
    </nav>
  );
}
