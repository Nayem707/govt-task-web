import { Spinner } from '../ui'

export default function RouteFallback() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center px-6 py-16">
      <Spinner />
    </div>
  )
}
