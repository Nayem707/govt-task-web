import { Link } from 'react-router'
import { EmptyState, PageHeader } from '../../../components/dash'
import { Button } from '../../../components/ui'
import { USER_PATHS } from '../../../features/user-portal'

export default function UserNotFound() {
  return (
    <main>
      <PageHeader title="পৃষ্ঠা পাওয়া যায়নি" />
      <EmptyState
        title="এই ব্যবহারকারী রুটটি নেই"
        description="নেভিগেশন থেকে একটি বৈধ পৃষ্ঠা বেছে নিন।"
        action={
          <div className="flex flex-wrap justify-center gap-2">
            <Button to={USER_PATHS.dashboard} size="compact">
              ড্যাশবোর্ড
            </Button>
            <Link
              to="/"
              className="text-brand-800 inline-flex items-center px-3 text-sm font-semibold hover:underline"
            >
              পাবলিক হোম
            </Link>
          </div>
        }
      />
    </main>
  )
}
