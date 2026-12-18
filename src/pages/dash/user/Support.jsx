import { Link } from 'react-router'
import { DemoNotice, PageHeader } from '../../../components/dash'
import { Button } from '../../../components/ui'
import { OFFICIAL_CONTACT_URL, OFFICIAL_PORTAL_URL } from '../../../config/appConfig'

const FAQS = [
  {
    q: 'এখান থেকে কি আসল আবেদন জমা যায়?',
    a: 'না। এটি ডেমো পোর্টাল। আসল আবেদন শুধু সরকারি ওয়েবসাইটে।',
  },
  {
    q: 'ফি কোথায় দেখব?',
    a: 'পাবলিক “পাসপোর্ট ফি” পৃষ্ঠা বা সরকারি পোর্টালে হালনাগাদ তথ্য দেখুন।',
  },
  {
    q: 'ট্র্যাকিং কি লাইভ?',
    a: 'না। ট্র্যাকিং পৃষ্ঠা ডেমো রেফারেন্স দেখায়; API সংযুক্ত নয়।',
  },
]

export default function Support() {
  return (
    <main>
      <PageHeader
        title="সহায়তা"
        description="সাধারণ প্রশ্ন ও সরকারি সম্পদের লিংক।"
      />
      <DemoNotice className="mb-6" />

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="text-ink-900 text-lg font-bold">সাধারণ জিজ্ঞাসা</h2>
        <ul className="mt-4 space-y-4">
          {FAQS.map((item) => (
            <li key={item.q}>
              <p className="font-semibold text-slate-900">{item.q}</p>
              <p className="text-ink-600 mt-1 text-sm leading-relaxed">{item.a}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="text-ink-900 text-lg font-bold">দরকারি লিংক</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button href={OFFICIAL_PORTAL_URL} size="sm">
            সরকারি পোর্টাল
          </Button>
          <Button href={OFFICIAL_CONTACT_URL} variant="outline" size="sm">
            সরকারি যোগাযোগ
          </Button>
          <Button to="/instructions" variant="outline" size="sm">
            নির্দেশাবলী
          </Button>
          <Button to="/fees" variant="outline" size="sm">
            ফি
          </Button>
          <Link
            to="/contact"
            className="text-brand-800 inline-flex items-center px-3 text-sm font-semibold hover:underline"
          >
            সাইট যোগাযোগ ফর্ম
          </Link>
        </div>
      </section>
    </main>
  )
}
