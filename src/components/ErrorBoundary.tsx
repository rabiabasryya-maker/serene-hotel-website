import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected error occurred.',
    };
  }

  override componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('Serene Hotel ErrorBoundary:', error, info);
  }

  override render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF7F1] text-[#16231D] flex items-center justify-center px-6">
          <div className="max-w-lg w-full bg-white border border-[#E5DEC9] rounded-xl p-8 text-center shadow-sm">
            <p className="text-xs tracking-[0.18em] uppercase text-[#9E7B3B] font-medium mb-3">
              Serene Hotel Islamabad
            </p>
            <h1 className="font-display text-3xl font-semibold text-[#0E2A1F] mb-3">
              Something needs a quick refresh
            </h1>
            <p className="text-sm text-[#516058] leading-relaxed mb-6">
              {this.state.errorMessage.startsWith('{')
                ? 'A database permission or network error interrupted this action.'
                : this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 rounded-lg bg-[#0E2A1F] text-[#FAF7F1] text-sm font-medium hover:bg-[#163B2C] transition-colors cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
