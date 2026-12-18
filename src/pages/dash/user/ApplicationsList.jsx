import { Link, useSearchParams } from 'react-router'
import { useMemo } from 'react'
import {
  DemoNotice,
  EmptyState,
  PageHeader,
  StatusBadge,
} from '../../../components/dash'
import { Button, Input } from '../../../components/ui'
import {
  STATUS_META,
  USER_PATHS,
  filterDemoApplications,
} from '../../../features/user-portal'

const PAGE_SIZE = 5
const STATUS_OPTIONS = [
  { value: 'all', label: 'সব স্ট্যাটাস' },
  ...Object.entries(STATUS_META).map(([value, meta]) => ({
    value,
    label: meta.label,
  })),
]

export default function ApplicationsList() {
  const [params, setParams] = useSearchParams()
  const status = params.get('status') || 'all'
  const search = params.get('search') || ''
  const page = Math.max(1, Number(params.get('page') || '1') || 1)

  const filtered = useMemo(
    () => filterDemoApplications({ status, search }),
    [status, search],
  )

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const pageItems = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  )

  function updateParam(key, value) {
    const next = new URLSearchParams(params)
    if (!value || value === 'all' || (key === 'page' && value === '1')) {
      next.delete(key)
    } else {
      next.set(key, value)
    }
    if (key !== 'page') next.delete('page')
    setParams(next, { replace: true })
  }

  return (
    <main>
      <PageHeader
        title="আমার আবেদন"
        description="ডেমো আবেদনের তালিকা — সার্চ ও ফিল্টার URL-এ সংরক্ষিত থাকে।"
        actions={
          <Button to={USER_PATHS.apply} size="compact">
            নতুন আবেদন
          </Button>
        }
      />
      <DemoNotice className="mb-6" />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <Input
          aria-label="আবেদন খুঁজুন"
          placeholder="রেফারেন্স, ধরন বা অফিস…"
          value={search}
          onChange={(event) => updateParam('search', event.target.value)}
          className="sm:max-w-sm"
        />
        <select
          aria-label="স্ট্যাটাস ফিল্টার"
          className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800"
          value={STATUS_OPTIONS.some((o) => o.value === status) ? status : 'all'}
          onChange={(event) => updateParam('status', event.target.value)}
        >
          {STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {pageItems.length === 0 ? (
        <EmptyState
          title="কোনো আবেদন পাওয়া যায়নি"
          description="ফিল্টার পরিবর্তন করুন অথবা নতুন ডেমো আবেদন শুরু করুন।"
          action={
            <Button to={USER_PATHS.apply} size="compact">
              নতুন আবেদন
            </Button>
          }
        />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs tracking-wide text-slate-500 uppercase">
                <tr>
                  <th className="px-4 py-3 font-semibold">রেফারেন্স</th>
                  <th className="px-4 py-3 font-semibold">ধরন</th>
                  <th className="px-4 py-3 font-semibold">তারিখ</th>
                  <th className="px-4 py-3 font-semibold">স্ট্যাটাস</th>
                  <th className="px-4 py-3 font-semibold">অ্যাকশন</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {pageItems.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/80">
                    <td className="px-4 py-3 font-semibold whitespace-nowrap text-slate-900">
                      {item.id}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{item.type}</td>
                    <td className="px-4 py-3 whitespace-nowrap text-slate-600">
                      {item.submittedAt}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={item.status} />
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        to={USER_PATHS.application(item.id)}
                        className="text-brand-800 font-semibold hover:underline"
                      >
                        বিস্তারিত
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-slate-100 px-4 py-3 text-sm">
            <p className="text-slate-500">
              {filtered.length}টির মধ্যে পৃষ্ঠা {safePage}/{totalPages}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => updateParam('page', String(safePage - 1))}
                className="rounded-lg border border-slate-200 px-3 py-1.5 font-medium disabled:opacity-40"
              >
                পূর্ববর্তী
              </button>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => updateParam('page', String(safePage + 1))}
                className="rounded-lg border border-slate-200 px-3 py-1.5 font-medium disabled:opacity-40"
              >
                পরবর্তী
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
