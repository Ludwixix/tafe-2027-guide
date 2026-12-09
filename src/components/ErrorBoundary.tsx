import { Component, type ErrorInfo, type ReactNode } from 'react';
import { STORAGE_KEY } from '../hooks/usePersistentState';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

/** Last-resort guard so corrupt saved state cannot leave a blank page. */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Field guide crashed', error, info);
  }

  private handleReset = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="card" role="alert" style={{ margin: 24 }}>
          <h2 className="card-title">Something went wrong</h2>
          <p style={{ color: 'var(--ink-secondary)' }}>
            The saved state may be corrupted. Reset local data to recover.
          </p>
          <button type="button" className="btn btn-primary" onClick={this.handleReset}>
            Reset local data
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
