import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Sanctuary Error Caught:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#fff8f5] text-[#241910] flex flex-col items-center justify-center p-6 text-center font-sans">
          <div className="w-16 h-16 rounded-full bg-[#fde092]/60 text-[#715c1c] flex items-center justify-center text-3xl mb-4 shadow-sm">
            ✧
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold mb-2 text-[#241910]">
            Your sanctuary is taking a quiet breath
          </h1>
          <p className="text-[#444841] text-sm max-w-md mb-6 leading-relaxed">
            All your precious folded stars remain safe and stored in your device. Tap below to gently refresh your jar.
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => {
                this.setState({ hasError: false });
                window.location.reload();
              }}
              className="px-6 py-2.5 rounded-full bg-[#55624f] text-white text-sm font-semibold hover:bg-[#3e4a38] transition-colors shadow-xs"
            >
              Refresh My Jar
            </button>
            <button
              onClick={() => {
                try {
                  localStorage.clear();
                } catch {}
                window.location.reload();
              }}
              className="px-5 py-2.5 rounded-full bg-[#ffeadb] text-[#241910] text-sm font-semibold hover:bg-[#fae4d5] transition-colors border border-[#ebd6c7]"
            >
              Reset to Fresh Sanctuary
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
