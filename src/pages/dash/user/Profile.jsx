import { useSelector } from 'react-redux'
import { DemoNotice, PageHeader } from '../../../components/dash'
import { DEMO_PROFILE } from '../../../features/user-portal'

export default function Profile() {
  const user = useSelector((state) => state.auth.user)
  const profile = {
    ...DEMO_PROFILE,
    fullName: user?.name || DEMO_PROFILE.fullName,
    email: user?.email || DEMO_PROFILE.email,
  }

  return (
    <main>
      <PageHeader
        title="প্রোফাইল"
        description="ডেমো প্রোফাইল তথ্য — ব্রাউজারে স্থায়ীভাবে সংরক্ষিত হয় না।"
      />
      <DemoNotice className="mb-6" />

      <section className="max-w-2xl rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex items-center gap-4">
          <span className="bg-brand-100 text-brand-800 grid h-14 w-14 place-items-center rounded-2xl text-xl font-bold">
            {profile.fullName.slice(0, 1).toUpperCase()}
          </span>
          <div>
            <h2 className="text-ink-900 text-xl font-bold">{profile.fullName}</h2>
            <p className="text-ink-500 text-sm">{profile.email}</p>
          </div>
        </div>

        <dl className="mt-8 grid gap-4 sm:grid-cols-2">
          {[
            ['মোবাইল', profile.phone],
            ['NID', profile.nidHint],
            ['ঠিকানা', profile.address],
            ['ভাষা', profile.preferredLanguage === 'bn' ? 'বাংলা' : 'English'],
          ].map(([label, value]) => (
            <div key={label} className="rounded-xl bg-slate-50 px-4 py-3">
              <dt className="text-ink-500 text-xs font-semibold tracking-wide uppercase">
                {label}
              </dt>
              <dd className="text-ink-900 mt-1 text-sm font-medium">{value}</dd>
            </div>
          ))}
        </dl>

        <p className="text-ink-500 mt-6 text-sm">
          সম্পাদনা UI শুধুমাত্র প্রদর্শনী — ব্যাকএন্ড সংযুক্ত নয়।
        </p>
      </section>
    </main>
  )
}
