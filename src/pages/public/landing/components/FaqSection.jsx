import { faqs } from '../constants'
import { ChevronDown } from '../icons'

export default function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-20 bg-ink-100/60">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:py-20">
        <p className="text-center text-sm font-semibold text-brand-700">FAQ</p>
        <h2 className="mt-2 text-center text-3xl font-extrabold tracking-tight">Common questions</h2>
        <div className="mt-10 space-y-3">
          {faqs.map(([question, answer], index) => (
            <details
              key={question}
              className="group rounded-2xl bg-white p-5 ring-1 ring-ink-100"
              {...(index === 0 ? { open: true } : {})}
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold">
                {question}
                <ChevronDown />
              </summary>
              <p className="mt-3 text-sm text-ink-500">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
