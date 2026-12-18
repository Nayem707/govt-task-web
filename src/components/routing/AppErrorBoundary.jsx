import { Component } from 'react'

/**
 * Catches unexpected render errors so one subtree failure
 * does not blank the entire app shell.
 * Uses plain anchors so the fallback works outside Router.
 */
export default class AppErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error('AppErrorBoundary:', error, info)
  }

  handleRetry = () => {
    this.setState({ hasError: false })
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <main
            role="alert"
            className="mx-auto flex min-h-[50vh] max-w-lg flex-col items-center justify-center px-6 py-20 text-center"
          >
            <p className="text-brand-700 text-sm font-semibold tracking-wide uppercase">
              Error
            </p>
            <h1 className="text-ink-900 mt-3 text-2xl font-bold tracking-tight">
              কিছু একটা ভুল হয়েছে
            </h1>
            <p className="text-ink-600 mt-3 text-sm leading-relaxed">
              পৃষ্ঠাটি আবার চেষ্টা করুন। সমস্যা থাকলে হোমে ফিরে যান।
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={this.handleRetry}
                className="bg-brand-800 hover:bg-brand-900 inline-flex cursor-pointer rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition"
              >
                আবার চেষ্টা করুন
              </button>
              <a
                href="/"
                className="border-ink-300 text-ink-700 hover:border-brand-400 hover:bg-brand-50 inline-flex rounded-xl border px-5 py-2.5 text-sm font-semibold transition"
              >
                হোমে ফিরে যান
              </a>
            </div>
          </main>
        )
      )
    }

    return this.props.children
  }
}
