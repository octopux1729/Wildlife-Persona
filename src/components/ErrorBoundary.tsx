import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Quiz crashed:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="grid min-h-dvh place-items-center p-6 text-center">
          <div className="max-w-md rounded-3xl border border-line bg-paper-2 p-8 shadow-card">
            <p className="font-display text-3xl font-semibold tracking-tight">Something went off the trail.</p>
            <p className="mt-3 leading-relaxed text-ink-2">
              An unexpected error interrupted the quiz. Nothing you entered was saved anywhere—just start again.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 inline-flex h-11 cursor-pointer items-center rounded-full bg-moss px-6 font-semibold text-paper-2 transition-colors hover:bg-moss-2"
            >
              Restart the quiz
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
