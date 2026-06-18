import { Component } from 'react'

class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) return (
      <div className="flex-1 flex flex-col items-center justify-center gap-3 px-4 py-16">
        <p className="text-4xl">⚠️</p>
        <p className="text-white text-xl font-semibold">Something went wrong</p>
        <p className="text-gray-400 text-sm">Try refreshing the page.</p>
        <button
          onClick={() => this.setState({ hasError: false })}
          className="mt-2 bg-pink-600 hover:bg-pink-700 text-white text-sm px-5 py-2 rounded-xl transition-colors"
        >
          Try again
        </button>
      </div>
    )
    return this.props.children
  }
}

export default ErrorBoundary
