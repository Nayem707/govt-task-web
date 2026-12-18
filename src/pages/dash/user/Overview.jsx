import { Link } from 'react-router'
import { useSelector } from 'react-redux'
import {
  BellIcon,
  ClipboardDocumentListIcon,
  DocumentPlusIcon,
} from '@heroicons/react/24/outline'
import {
  DemoNotice,
  PageHeader,
  StatCard,
  StatusBadge,
} from '../../../components/dash'
import { Button } from '../../../components/ui'
import {
  DEMO_ACTIVITY,
  DEMO_APPLICATIONS,
  DEMO_NOTIFICATIONS,
  USER_PATHS,
} from '../../../features/user-portal'

export default function Overview() {
  const user = useSelector((state) => state.auth.user)
  const active = DEMO_APPLICATIONS.filter((item) =>
    ['pending', 'biometric', 'processing'].includes(item.status),
  ).length
  const unread = DEMO_NOTIFICATIONS.filter((item) => !item.read).length

  return (
    <main>
      <PageHeader
        title={`স্বাগতম, ${user?.name || 'ব্যবহারকারী'}`}
        description="ডেমো ই-পাসপোর্ট ব্যবহারকারী পোর্টাল — আবেদন ও স্ট্যাটাস দেখুন।"
        actions={
          <Button to={USER_PATHS.apply} size="compact" className="relative z-0">
            নতুন আবেদন
          </Button>
        }
      />

      <DemoNotice className="mb-6" />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="মোট আবেদন"
          value={DEMO_APPLICATIONS.length}
          hint="ডেমো রেকর্ড"
          icon={ClipboardDocumentListIcon}
        />
        <StatCard
          label="চলমান"
          value={active}
          hint="প্রক্রিয়াধীন / বায়োমেট্রিক"
          icon={DocumentPlusIcon}
        />
        <StatCard
          label="অপঠিত নোটিশ"
          value={unread}
          hint="ডেমো নোটিফিকেশন"
          icon={BellIcon}
        />
      </div>

      <section className="mt-8 grid gap-6 lg:grid-cols-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-3">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-ink-900 text-lg font-bold">সাম্প্রতিক আবেদন</h2>
            <Link
              to={USER_PATHS.applications}
              className="text-brand-800 text-sm font-semibold hover:underline"
            >
              সব দেখুন
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-slate-100">
            {DEMO_APPLICATIONS.slice(0, 3).map((item) => (
              <li key={item.id} className="flex flex-wrap items-center gap-3 py-3">
                <div className="min-w-0 flex-1">
                  <Link
                    to={USER_PATHS.application(item.id)}
                    className="text-ink-900 font-semibold hover:text-brand-800"
                  >
                    {item.id}
                  </Link>
                  <p className="text-ink-500 text-sm">
                    {item.type} · {item.submittedAt}
                  </p>
                </div>
                <StatusBadge status={item.status} />
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-2">
          <h2 className="text-ink-900 text-lg font-bold">গুরুত্বপূর্ণ নোটিশ</h2>
          <ul className="text-ink-600 mt-4 space-y-3 text-sm leading-relaxed">
            <li>বায়োমেট্রিকের সময় NID ও ডেলিভারি স্লিপ সাথে রাখুন।</li>
            <li>ফি ও সময়সীমা শুধু সরকারি পোর্টালে যাচাই করুন।</li>
            <li>এই পোর্টাল থেকে কোনো আসল আবেদন জমা হয় না।</li>
          </ul>
          <div className="mt-5 flex flex-col gap-2">
            <Button to={USER_PATHS.tracking} variant="outline" size="sm">
              ট্র্যাকিং
            </Button>
            <Button to={USER_PATHS.support} variant="outline" size="sm">
              সহায়তা
            </Button>
          </div>
        </div>
      </section>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="text-ink-900 text-lg font-bold">সাম্প্রতিক কার্যক্রম</h2>
        <ul className="mt-4 space-y-3">
          {DEMO_ACTIVITY.map((item) => (
            <li key={item.id} className="flex gap-3 text-sm">
              <span className="text-ink-500 shrink-0 font-medium">{item.at}</span>
              <span className="text-ink-700">{item.text}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
