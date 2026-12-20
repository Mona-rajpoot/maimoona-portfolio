import { Component } from 'react'

export default class ErrorBoundary extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  render() {
    if (this.state.error) {
      return (
        <main className="mx-auto max-w-3xl px-6 py-16">
          <h1 className="font-heading text-3xl text-lavender">Something went wrong</h1>
          <pre className="mt-4 whitespace-pre-wrap rounded-xl bg-midnight p-4 text-sm text-soft">
            {String(this.state.error)}
          </pre>
        </main>
      )
    }
    return this.props.children
  }
}