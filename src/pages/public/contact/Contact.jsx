import { ArrowRightIcon } from '@heroicons/react/24/outline'
import {
  FormField,
  Input,
  PageBreadcrumb,
  Panel,
  Textarea,
} from '../../../components/ui'
import { useFormState } from '../../../hooks/useFormState'
import { OFFICIAL } from '../landing/constants'
import OfficialCta from '../shared/OfficialCta.jsx'
import PageHero from '../shared/PageHero.jsx'

const initialForm = {
  applicationId: '',
  fullName: '',
  email: '',
  problem: '',
}

export default function Contact() {
  const { values: form, updateField } = useFormState(initialForm)

  function handleSubmit(event) {
    event.preventDefault()
    // UI-only: opens official portal until a real support API exists.
    window.open(OFFICIAL, '_blank', 'noopener,noreferrer')
  }

  return (
    <main>
      <PageHero
        eyebrow="যোগাযোগ"
        title="যোগাযোগ করুন"
        description="ই-পাসপোর্ট আবেদনে সহায়তার জন্য আপনার অনুরোধ পাঠান।"
      />

      <div className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
        <PageBreadcrumb current="যোগাযোগ" />

        <Panel>
          <h2 className="text-ink-900 text-2xl font-extrabold tracking-tight">
            যোগাযোগ করুন
          </h2>
          <p className="text-ink-600 mt-2">
            নিচের ফর্মটি পূরণ করুন। সরাসরি সহায়তা সরকারি পোর্টালে দেওয়া হয়।
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <FormField
              id="applicationId"
              label="আবেদন আইডি / অনলাইন নিবন্ধন আইডি"
            >
              <Input
                id="applicationId"
                name="applicationId"
                type="text"
                value={form.applicationId}
                onChange={updateField('applicationId')}
                placeholder="আবেদন করে থাকলে OID লিখুন"
                autoComplete="off"
              />
            </FormField>

            <FormField id="fullName" label="পূর্ণ নাম">
              <Input
                id="fullName"
                name="fullName"
                type="text"
                value={form.fullName}
                onChange={updateField('fullName')}
                placeholder="নামের প্রথম ও শেষ অংশ"
                autoComplete="name"
                required
              />
            </FormField>

            <FormField id="email" label="ইমেইল ঠিকানা">
              <Input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={updateField('email')}
                placeholder="অ্যাকাউন্টধারীর ইমেইল ঠিকানা"
                autoComplete="email"
                required
              />
            </FormField>

            <FormField id="problem" label="আপনার সমস্যার বিবরণ দিন">
              <Textarea
                id="problem"
                name="problem"
                rows={6}
                value={form.problem}
                onChange={updateField('problem')}
                placeholder="আপনার সমস্যার বিবরণ লিখুন"
                required
              />
            </FormField>

            <button
              type="submit"
              className="bg-brand-800 hover:bg-brand-900 focus-visible:outline-brand-600 inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-xl px-6 py-3 text-base font-semibold text-white transition focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto"
            >
              অনুরোধ পাঠান
            </button>
          </form>

          <p className="text-ink-500 mt-5 text-sm">
            এই নমুনা ফর্ম আপনাকে সরকারি পোর্টালে নিয়ে যাবে। এই সাইটে সহায়তার
            অনুরোধ সংরক্ষণ করা হয় না।
          </p>
        </Panel>

        <div className="mt-10">
          <OfficialCta
            title="সরকারি যোগাযোগ ও সহায়তা প্রয়োজন?"
            body="হেল্পলাইন নম্বর ও সহায়তার তথ্য epassport.gov.bd-এ পাওয়া যাবে।"
            button="সরকারি সহায়তার তথ্য দেখুন"
            icon={ArrowRightIcon}
          />
        </div>
      </div>
    </main>
  )
}
