import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, reset } from './counterSlice'

export default function Counter() {
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  return (
    <section className="w-full max-w-sm rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center">
      <p className="text-sm tracking-wide text-slate-400">Redux counter</p>
      <p className="mt-3 text-6xl font-semibold tabular-nums">{count}</p>
      <div className="mt-8 flex justify-center gap-3">
        <button
          type="button"
          className="rounded-lg bg-slate-800 px-5 py-2 text-lg hover:bg-slate-700"
          onClick={() => dispatch(decrement())}
        >
          −
        </button>
        <button
          type="button"
          className="rounded-lg bg-sky-600 px-5 py-2 text-lg hover:bg-sky-500"
          onClick={() => dispatch(increment())}
        >
          +
        </button>
      </div>
      <button
        type="button"
        className="mt-5 text-sm text-slate-400 underline-offset-4 hover:underline"
        onClick={() => dispatch(reset())}
      >
        Reset
      </button>
    </section>
  )
}
