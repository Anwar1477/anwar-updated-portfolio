import { Component } from 'react';

/**
 * Minimal error boundary for non-critical, decorative subtrees (e.g. the WebGL
 * hero background). If the child throws, we render `fallback` (nothing by
 * default) instead of letting the error blank the surrounding UI.
 */
export default class SafeBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    if (import.meta.env.DEV) {
      console.warn('SafeBoundary caught an error, rendering fallback:', error);
    }
  }

  render() {
    if (this.state.failed) return this.props.fallback ?? null;
    return this.props.children;
  }
}
