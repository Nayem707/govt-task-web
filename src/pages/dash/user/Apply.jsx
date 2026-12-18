import { useState } from 'react'
import { Link } from 'react-router'
import { DemoNotice, PageHeader } from '../../../components/dash'
import { Button, FormField, Input } from '../../../components/ui'
import { OFFICIAL_PORTAL_URL } from '../../../config/appConfig'
import { USER_PATHS } from '../../../features/user-portal'
import { useFormState } from '../../../hooks/useFormState'

const TYPES = [
  { value: 'new', label: 'নতুন ই-পাসপোর্ট' },
  { value: 'renewal', label: 'নবায়ন' },
  { value: 'reissue', label: 'পুনঃইস্যু' },
]

export default function Apply() {
  const { values, updateField, reset } = useFormState({
    type: 'new',
    fullName: '',
    email: '',
  })
  const [submitted, setSubmitted] = useState(false)

  function onSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <main>
      <PageHeader
        title="নতুন আবেদন"
        description="UI-only ডেমো ফর্ম — সরকারি পোর্টালে আসল আবেদন জমা দিন।"
      />
      <DemoNotice className="mb-6" />

      {submitted ? (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
          <h2 className="text-lg font-bold text-emerald-950">ডেমো সংরক্ষণ হয়েছে</h2>
          <p className="mt-2 text-sm text-emerald-900">
            কোনো সার্ভারে তথ্য পাঠানো হয়নি। আসল আবেদনের জন্য সরকারি পোর্টাল ব্যবহার করুন।
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Button
              type="button"
              size="compact"
              onClick={() => {
                setSubmitted(false)
                reset()
              }}
            >
              আবার পূরণ
            </Button>
            <Button href={OFFICIAL_PORTAL_URL} variant="outline" size="compact">
              সরকারি পোর্টাল
            </Button>
            <Button to={USER_PATHS.applications} variant="outline" size="compact">
              আমার আবেদন
            </Button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={onSubmit}
          className="max-w-xl space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
        >
          <FormField id="apply-type" label="আবেদনের ধরন">
            <select
              id="apply-type"
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"
              value={values.type}
              onChange={updateField('type')}
            >
              {TYPES.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </FormField>
          <FormField id="apply-name" label="পূর্ণ নাম">
            <Input
              id="apply-name"
              required
              value={values.fullName}
              onChange={updateField('fullName')}
            />
          </FormField>
          <FormField id="apply-email" label="ইমেইল">
            <Input
              id="apply-email"
              type="email"
              required
              value={values.email}
              onChange={updateField('email')}
            />
          </FormField>
          <p className="text-ink-500 text-sm">
            ধাপভিত্তিক অফিসিয়াল ওয়ার্কফ্লো এখানে নেই। নির্দেশাবলী:{' '}
            <Link to="/instructions" className="text-brand-800 font-semibold hover:underline">
              পাবলিক নির্দেশাবলী
            </Link>
          </p>
          <Button type="submit" className="w-full sm:w-auto">
            ডেমো হিসেবে সংরক্ষণ
          </Button>
        </form>
      )}
    </main>
  )
}
