import { DocumentsNoticesSection } from '../landing/components'
import OfficialCta from '../shared/OfficialCta.jsx'
import PageHero from '../shared/PageHero.jsx'

export default function Instructions() {
  return (
    <main>
      <PageHero
        eyebrow="INSTRUCTIONS"
        title="Have a look before applying"
        description="Review the documents and safety notices you should prepare before starting your e-Passport application."
      />
      <DocumentsNoticesSection />
      <div className="mx-auto max-w-7xl px-4 pb-16">
        <OfficialCta
          title="Confirm the full checklist officially"
          body="Document requirements can vary by case. Always verify the latest instructions on the government portal."
          button="Read official instructions"
        />
      </div>
    </main>
  )
}
