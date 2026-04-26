"use client";

import React from "react";
import { motion } from "framer-motion";
import { AlertTriangle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("[BetterMinds ErrorBoundary]", error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: undefined });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center min-h-[400px] p-8 text-center"
        >
          <div className="w-16 h-16 bg-terra/10 rounded-full flex items-center justify-center mb-6">
            <AlertTriangle className="w-8 h-8 text-terra" strokeWidth={1.5} />
          </div>
          <h2 className="font-display text-2xl font-semibold text-ink mb-2">
            Something went wrong
          </h2>
          <p className="text-sm text-ink/50 font-light mb-6 max-w-md">
            We encountered an unexpected error. Please try again or contact support if the issue persists.
          </p>
          {process.env.NODE_ENV === "development" && this.state.error && (
            <pre className="bg-ink/5 rounded-xl p-4 text-xs text-ink/60 font-mono mb-6 max-w-lg overflow-auto max-h-32">
              {this.state.error.message}
            </pre>
          )}
          <div className="flex gap-3">
            <Button
              onClick={this.handleReset}
              className="bg-sage hover:bg-sage-dark text-cream px-8 py-3 rounded-full text-[10px] uppercase tracking-widest font-bold gap-2"
            >
              <RefreshCw className="w-4 h-4" strokeWidth={1.5} />
              Try Again
            </Button>
            <Button
              onClick={() => window.location.reload()}
              variant="outline"
              className="border-sage/10 text-sage hover:bg-sage/5 px-8 py-3 rounded-full text-[10px] uppercase tracking-widest font-bold"
            >
              Reload Page
            </Button>
          </div>
        </motion.div>
      );
    }

    return this.props.children;
  }
}

