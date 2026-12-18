import { Link, useParams } from 'react-router'
import {
  DemoNotice,
  EmptyState,
  PageHeader,
  StatusBadge,
} from '../../../components/dash'
import { Button } from '../../../components/ui'
import {
  USER_PATHS,
  getDemoApplication,
} from '../../../features/user-portal'

export default function ApplicationDetail() {
  const { applicationId } = useParams()
  const application = getDemoApplication(applicationId)

  if (!application) {
    return (
      <main>
        <PageHeader title="আবেদন পাওয়া যায়নি" />
        <EmptyState
          title="রেকর্ড নেই"
          description={`“${applicationId || ''}” আইডির কোনো ডেমো আবেদন নেই।`}
          action={
            <Button to={USER_PATHS.applications} size="compact">
              তালিকায় ফিরুন
            </Button>
          }
        />
      </main>
    )
  }

  return (
    <main>
      <nav className="text-ink-500 mb-4 text-sm" aria-label="Breadcrumb">
        <Link to={USER_PATHS.applications} className="hover:text-brand-800">
          আমার আবেদন
        </Link>
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        <span className="text-ink-800 font-medium">{application.id}</span>
      </nav>

      <PageHeader
        title={application.id}
        description={application.type}
        actions={<StatusBadge status={application.status} />}
      />

      <DemoNotice className="mb-6" />

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-ink-900 text-lg font-bold">আবেদনের তথ্য</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-ink-500">ধরন</dt>
              <dd className="font-medium text-slate-900">{application.type}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-ink-500">জমা</dt>
              <dd className="font-medium text-slate-900">
                {application.submittedAt}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-ink-500">হালনাগাদ</dt>
              <dd className="font-medium text-slate-900">
                {application.updatedAt}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-ink-500">অফিস</dt>
              <dd className="text-right font-medium text-slate-900">
                {application.office}
              </dd>
            </div>
          </dl>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-ink-900 text-lg font-bold">আবেদনকারী</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-ink-500">নাম</dt>
              <dd className="font-medium text-slate-900">
                {application.applicantName}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-ink-500">NID</dt>
              <dd className="font-medium text-slate-900">
                {application.nidHint}
              </dd>
            </div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-2">
            <Button to={USER_PATHS.tracking} variant="outline" size="sm">
              ট্র্যাকিং
            </Button>
            <Button to={USER_PATHS.support} variant="outline" size="sm">
              সহায়তা
            </Button>
          </div>
        </section>
      </div>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="text-ink-900 text-lg font-bold">টাইমলাইন</h2>
        <ol className="mt-5 space-y-4">
          {application.timeline.map((step) => (
            <li key={step.id} className="flex gap-3">
              <span
                className={`mt-1 h-3 w-3 shrink-0 rounded-full ${
                  step.done ? 'bg-brand-600' : 'bg-slate-300'
                }`}
                aria-hidden="true"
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
      </section>
    </main>
  )
}
