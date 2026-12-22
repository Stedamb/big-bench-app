import { Component, type ErrorInfo, type ReactNode } from "react";
import { Button } from "@/components/ui/button";

/** Last resort for render errors and failed chunk loads after a new deploy. */
class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Unhandled render error", error, info.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="min-h-svh grid place-items-center px-6 text-center">
        <div className="max-w-sm">
          <h1 className="font-display text-4xl mb-3">Qualcosa si è inceppato</h1>
          <p className="text-muted-foreground mb-6">
            La pagina non si è caricata correttamente. Le tue visite salvate sono al sicuro.
          </p>
          <Button size="lg" onClick={() => window.location.assign("/")}>Ricarica l'app</Button>
        </div>
      </main>
    );
  }
}

export default ErrorBoundary;
