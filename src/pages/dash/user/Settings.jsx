import { Link } from 'react-router'
import { DemoNotice, PageHeader } from '../../../components/dash'
import { Button } from '../../../components/ui'

export default function Settings() {
  return (
    <main>
      <PageHeader
        title="সেটিংস"
        description="অ্যাকাউন্ট ও অ্যাক্সেসিবিলিটি পছন্দ — ডেমো সেশন।"
      />
      <DemoNotice className="mb-6" />

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-ink-900 text-lg font-bold">অ্যাকাউন্ট</h2>
          <ul className="text-ink-600 mt-4 space-y-2 text-sm">
            <li>ডেমো সেশন ব্রাউজার রিফ্রেশে মুছে যায়।</li>
            <li>পাসওয়ার্ড পরিবর্তন বা ইমেইল যাচাই এখানে নেই।</li>
            <li>নোটিফিকেশন প্রেফারেন্স শুধু UI নমুনা।</li>
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-ink-900 text-lg font-bold">অ্যাক্সেসিবিলিটি</h2>
          <p className="text-ink-600 mt-3 text-sm leading-relaxed">
            সাইটব্যাপী অ্যাক্সেসিবিলিটি মেনু ইতিমধ্যে আছে। নতুন ডুপ্লিকেট কন্ট্রোল
            তৈরি করা হয়নি — নিচের ভাসমান বোতাম ব্যবহার করুন।
          </p>
          <p className="text-ink-500 mt-4 text-sm">
            পছন্দসমূহ <code className="text-ink-700">localStorage</code>-এ সংরক্ষিত হয়।
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-2">
          <h2 className="text-ink-900 text-lg font-bold">দ্রুত লিংক</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button to="/fees" variant="outline" size="sm">
              পাসপোর্ট ফি
            </Button>
            <Button to="/instructions" variant="outline" size="sm">
              নির্দেশাবলী
            </Button>
            <Link
              to="/contact"
              className="text-brand-800 inline-flex items-center px-3 text-sm font-semibold hover:underline"
            >
              পাবলিক যোগাযোগ
            </Link>
          </div>
        </section>
      </div>
    </main>
  )
}
