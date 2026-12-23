"use client";

import { Component, type ReactNode } from "react";
import { siteConfig } from "@/lib/config";

type Props = {
  children: ReactNode;
  onForceEnter: () => void;
};

type State = { failed: boolean };

export default class SafeOpening extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch() {
    // Fall back to a simple, accessible entrance if the cinematic intro fails.
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-gradient-to-b from-[#fde8ee] via-[#fff5f8] to-[#f3eaf8] px-6 text-center">
          <p className="font-script text-3xl text-rose-deep">
            {siteConfig.opening.greeting}
          </p>
          <p className="text-ink-soft max-w-md">
            {siteConfig.opening.welcomeHeading}
          </p>
          <button
            onClick={this.props.onForceEnter}
            className="btn-primary"
            type="button"
          >
            {siteConfig.opening.beginButton}
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
