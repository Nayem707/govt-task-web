import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'
import {
  DemoNotice,
  EmptyState,
  PageHeader,
} from '../../../components/dash'
import { DEMO_NOTIFICATIONS } from '../../../features/user-portal'

function formatWhen(iso) {
  try {
    return new Intl.DateTimeFormat('bn-BD', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(iso))
  } catch {
    return iso
  }
}

export default function Notifications() {
  const [params, setParams] = useSearchParams()
  const filter = params.get('filter') === 'unread' ? 'unread' : 'all'
  const [items, setItems] = useState(() =>
    DEMO_NOTIFICATIONS.map((item) => ({ ...item })),
  )

  const visible = useMemo(() => {
    if (filter === 'unread') return items.filter((item) => !item.read)
    return items
  }, [items, filter])

  function setFilter(next) {
    const copy = new URLSearchParams(params)
    if (next === 'all') copy.delete('filter')
    else copy.set('filter', next)
    setParams(copy, { replace: true })
  }

  function markRead(id) {
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, read: true } : item,
      ),
    )
  }

  return (
    <main>
      <PageHeader
        title="নোটিফিকেশন"
        description="ডেমো নোটিফিকেশন তালিকা — সার্ভার সিঙ্ক নেই।"
      />
      <DemoNotice className="mb-6" />

      <div className="mb-4 flex gap-2">
        {[
          { id: 'all', label: 'সব' },
          { id: 'unread', label: 'অপঠিত' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`rounded-full px-3 py-1.5 text-sm font-semibold ${
              filter === tab.id
                ? 'bg-brand-800 text-white'
                : 'bg-white text-slate-600 ring-1 ring-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <EmptyState
          title="কোনো নোটিফিকেশন নেই"
          description="অপঠিত ফিল্টার খালি হতে পারে।"
        />
      ) : (
        <ul className="space-y-3">
          {visible.map((item) => (
            <li
              key={item.id}
              className={`rounded-2xl border bg-white p-4 ${
                item.read ? 'border-slate-200' : 'border-brand-200 bg-brand-50/40'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-bold text-slate-900">{item.title}</p>
                  <p className="text-ink-600 mt-1 text-sm leading-relaxed">
                    {item.body}
                  </p>
                  <p className="text-ink-500 mt-2 text-xs">
                    {formatWhen(item.createdAt)} · {item.category}
                  </p>
                </div>
                {!item.read ? (
                  <button
                    type="button"
                    onClick={() => markRead(item.id)}
                    className="text-brand-800 text-sm font-semibold hover:underline"
                  >
                    পঠিত চিহ্নিত
                  </button>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
