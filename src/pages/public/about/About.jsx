import { Link } from 'react-router'
import PageHero from '../shared/PageHero.jsx'

export default function About() {
  return (
    <main>
      <PageHero
        eyebrow="ABOUT"
        title="A starter, not a framework."
        description="This app is React 19, Tailwind CSS v4, and Redux Toolkit on Vite. The landing page is a route. Auth and accessibility live as features. Nothing else is wired until you add it."
        imageSrc="/images/passports.webp"
        imageAlt="Bangladesh e-Passport covers"
      />
      <div className="mx-auto max-w-5xl px-6 py-20">
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          <article className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="text-lg font-medium">Pages</h2>
            <p className="mt-2 text-slate-400">
              <code className="text-slate-200">src/pages</code> holds screens
              the URL can open. Each page folder exports one component from
              its <code className="text-slate-200">index.js</code>.
            </p>
          </article>
          <article className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="text-lg font-medium">Features</h2>
            <p className="mt-2 text-slate-400">
              <code className="text-slate-200">src/features</code> holds UI
              that owns Redux state. Other files import the public API, not
              the slice file.
            </p>
          </article>
        </div>

        <p className="mt-10 text-slate-400">
          Add a page by copying <code className="text-slate-200">src/pages/public/about</code>,
          then register the route in the matching file under <code className="text-slate-200">src/routes</code>.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block text-sky-400 underline-offset-4 hover:underline"
        >
          Back to home
        </Link>
      </div>
    </main>
  )
}
