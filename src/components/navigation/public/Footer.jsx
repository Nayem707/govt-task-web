import { useState } from "react";

const footerLinks = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Changelog", href: "#changelog" },
    { label: "Roadmap", href: "#roadmap" },
  ],
  Company: [
    { label: "About", href: "#about" },
    { label: "Careers", href: "#careers" },
    { label: "Blog", href: "#blog" },
    { label: "Contact", href: "#contact" },
  ],
  Resources: [
    { label: "Help Center", href: "#help" },
    { label: "Documentation", href: "#docs" },
    { label: "API Reference", href: "#api" },
    { label: "Status", href: "#status" },
  ],
  Legal: [
    { label: "Privacy", href: "#privacy" },
    { label: "Terms", href: "#terms" },
    { label: "Security", href: "#security" },
    { label: "Cookies", href: "#cookies" },
  ],
};

const socials = [
  {
    label: "X",
    href: "#",
    icon: (
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    ),
  },
  {
    label: "GitHub",
    href: "#",
    icon: (
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-1.94c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.71h.05c.53-1 1.83-2.06 3.76-2.06 4.02 0 4.76 2.65 4.76 6.09V21h-4v-5.5c0-1.31-.02-3-1.83-3-1.83 0-2.11 1.43-2.11 2.9V21H9z" />
    ),
  },
  {
    label: "YouTube",
    href: "#",
    icon: (
      <path d="M23.5 6.2a3 3 0 0 0-2.11-2.13C19.5 3.56 12 3.56 12 3.56s-7.5 0-9.39.51A3 3 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3 3 0 0 0 2.11 2.13c1.89.51 9.39.51 9.39.51s7.5 0 9.39-.51a3 3 0 0 0 2.11-2.13A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8zM9.6 15.6V8.4l6.24 3.6z" />
    ),
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const year = new Date().getFullYear();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    // TODO: wire to your API
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3500);
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="bg-ink-900 text-ink-100 relative overflow-hidden">
      {/* Decorative gradient glow */}
      <div
        aria-hidden="true"
        className="bg-brand-500/20 pointer-events-none absolute -top-40 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full blur-3xl"
      />
      <div
        aria-hidden="true"
        className="bg-brand-400/10 pointer-events-none absolute right-0 -bottom-32 h-72 w-72 rounded-full blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 pt-16 pb-8 lg:px-8">
        {/* Top: brand + newsletter */}
        <div className="border-ink-700/60 grid gap-12 border-b pb-12 lg:grid-cols-2 lg:items-center">
          <div>
            <a href="#" className="inline-flex items-center gap-2.5">
              <span className="bg-brand-500 text-ink-900 shadow-brand-500/30 grid h-10 w-10 place-items-center rounded-xl shadow-lg">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Zm0 2.3 6.5 3.6L12 11.5 5.5 7.9 12 4.3Zm-7 5.2 6 3.3v6.8l-6-3.3V9.5Zm8 10.1v-6.8l6-3.3v6.8l-6 3.3Z" />
                </svg>
              </span>
              <span className="text-lg font-semibold tracking-tight text-white">
                ePassport
              </span>
            </a>
            <p className="text-ink-300 mt-4 max-w-md text-sm leading-relaxed">
              Secure, fast, and paperless passport services — built for people
              on the move.
            </p>
          </div>

          {/* Newsletter */}
          <div className="lg:w-full lg:max-w-md lg:justify-self-end">
            <h3 className="text-sm font-semibold text-white">
              Stay in the loop
            </h3>
            <p className="text-ink-300 mt-1 text-sm">
              Product updates, tips, and release notes. No spam.
            </p>
            <form
              onSubmit={handleSubscribe}
              className="mt-4 flex flex-col gap-2 sm:flex-row"
            >
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="border-ink-700 bg-ink-900/60 placeholder:text-ink-500 focus:border-brand-500 focus:ring-brand-500/40 w-full rounded-lg border px-4 py-2.5 text-sm text-white transition focus:ring-2 focus:outline-none"
              />
              <button
                type="submit"
                className="bg-brand-500 text-ink-900 hover:bg-brand-400 focus-visible:ring-brand-300 inline-flex items-center justify-center gap-1.5 rounded-lg px-5 py-2.5 text-sm font-semibold transition focus-visible:ring-2 focus-visible:outline-none active:translate-y-px"
              >
                Subscribe
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            </form>
            {subscribed && (
              <p className="text-brand-300 mt-2 flex items-center gap-1.5 text-xs">
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                Thanks! Check your inbox to confirm.
              </p>
            )}
          </div>
        </div>

        {/* Middle: link columns */}
        <div className="grid grid-cols-2 gap-8 py-12 sm:grid-cols-2 md:grid-cols-4">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-ink-500 text-xs font-semibold tracking-wider uppercase">
                {category}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="group text-ink-300 inline-flex items-center gap-1 text-sm transition hover:text-white"
                    >
                      <span className="bg-brand-400 h-px w-0 transition-all duration-300 group-hover:w-3" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-ink-700/60 flex flex-col items-center justify-between gap-6 border-t pt-8 sm:flex-row">
          <p className="text-ink-500 text-xs">
            © {year} ePassport. All rights reserved.
          </p>

          <div className="flex items-center gap-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="border-ink-700 text-ink-300 hover:border-brand-500 hover:text-brand-300 focus-visible:ring-brand-300 grid h-9 w-9 place-items-center rounded-lg border transition hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:outline-none"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  {s.icon}
                </svg>
              </a>
            ))}
          </div>

          <button
            onClick={scrollToTop}
            className="group border-ink-700 text-ink-300 hover:border-brand-500 focus-visible:ring-brand-300 inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition hover:text-white focus-visible:ring-2 focus-visible:outline-none"
          >
            Back to top
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}
