import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import {
  DemoNotice,
  EmptyState,
  PageHeader,
  StatusBadge,
} from '../../../components/dash'
import { Button, FormField, Input } from '../../../components/ui'
import {
  USER_PATHS,
  getDemoApplication,
} from '../../../features/user-portal'

export default function Tracking() {
  const [params, setParams] = useSearchParams()
  const initialRef = params.get('ref') || ''
  const [refInput, setRefInput] = useState(initialRef)
  const [query, setQuery] = useState(initialRef)
  const [touched, setTouched] = useState(Boolean(initialRef))

  const application = useMemo(
    () => (query ? getDemoApplication(query.trim()) : null),
    [query],
  )

  function onSubmit(event) {
    event.preventDefault()
    const next = refInput.trim()
    setTouched(true)
    setQuery(next)
    const nextParams = new URLSearchParams(params)
    if (next) nextParams.set('ref', next)
    else nextParams.delete('ref')
    setParams(nextParams, { replace: true })
  }

  return (
    <main>
      <PageHeader
        title="আবেদন ট্র্যাকিং"
        description="ডেমো রেফারেন্স দিয়ে স্ট্যাটাস দেখুন — রিয়েল-টাইম API নেই।"
      />
      <DemoNotice className="mb-6" />

      <form
        onSubmit={onSubmit}
        className="mb-6 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-end"
      >
        <FormField
          id="track-ref"
          label="আবেদন রেফারেন্স"
          className="min-w-0 flex-1"
        >
          <Input
            id="track-ref"
            placeholder="যেমন: EP-2026-100421"
            value={refInput}
            onChange={(event) => setRefInput(event.target.value)}
          />
        </FormField>
        <Button type="submit" size="compact">
          খুঁজুন
        </Button>
      </form>

      {!touched ? (
        <EmptyState
          title="রেফারেন্স দিয়ে খুঁজুন"
          description="ডেমো আইডি ব্যবহার করুন, যেমন EP-2026-100421।"
        />
      ) : !application ? (
        <EmptyState
          title="কোনো মিল পাওয়া যায়নি"
          description="রেফারেন্স যাচাই করুন অথবা আবেদন তালিকা থেকে খুলুন।"
          action={
            <Button to={USER_PATHS.applications} size="compact">
              আমার আবেদন
            </Button>
          }
        />
      ) : (
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-ink-900 text-xl font-bold">{application.id}</h2>
              <p className="text-ink-500 text-sm">{application.type}</p>
            </div>
            <StatusBadge status={application.status} />
          </div>
          <ol className="mt-6 space-y-4">
            {application.timeline.map((step) => (
              <li key={step.id} className="flex gap-3">
                <span
                  className={`mt-1 h-3 w-3 shrink-0 rounded-full ${
                    step.done ? 'bg-brand-600' : 'bg-slate-300'
                  }`}
                />
                <div>
                  <p className="font-semibold text-slate-900">{step.label}</p>
                  <p className="text-ink-500 text-sm">
                    {step.at || 'এখনও নির্ধারিত নয়'}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <Link
            to={USER_PATHS.application(application.id)}
            className="text-brand-800 mt-6 inline-flex text-sm font-semibold hover:underline"
          >
            বিস্তারিত দেখুন
          </Link>
        </section>
      )}
    </main>
  )
}
