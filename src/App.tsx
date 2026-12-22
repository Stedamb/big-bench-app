import { lazy } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { AuthProvider } from "@/contexts/AuthContext";
import AppShell from "@/components/layout/AppShell";
import ErrorBoundary from "@/components/layout/ErrorBoundary";
import ProtectedRoute from "@/components/layout/ProtectedRoute";
import { useNativeAuthCallback } from "@/lib/nativeAuth";

// Lazy-loaded routes — each page is split into its own JS chunk
const Index = lazy(() => import("./pages/Index.tsx"));
const Progress = lazy(() => import("./pages/Progress.tsx"));
const Guestbook = lazy(() => import("./pages/Guestbook.tsx"));
const BenchDetailPage = lazy(() => import("./pages/BenchDetailPage.tsx"));
const Auth = lazy(() => import("./pages/Auth.tsx"));
const Settings = lazy(() => import("./pages/Settings.tsx"));
const Privacy = lazy(() => import("./pages/Privacy.tsx"));
const Cookies = lazy(() => import("./pages/Cookies.tsx"));
const NotFound = lazy(() => import("./pages/NotFound.tsx"));

const queryClient = new QueryClient();

const AnimatedRoutes = () => {
  const location = useLocation();
  useNativeAuthCallback();
  return (
    <div key={location.pathname} className="animate-page-in flex flex-1 flex-col">
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/guestbook" element={<Guestbook />} />
        <Route
          path="/progress"
          element={
            <ProtectedRoute>
              <Progress />
            </ProtectedRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          }
        />
        <Route path="/bench/:id" element={<BenchDetailPage />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/cookies" element={<Cookies />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

const App = () => (
  <ErrorBoundary>
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <QueryClientProvider client={queryClient}>
        <Sonner position="top-center" />
        <BrowserRouter>
          <AuthProvider>
            <AppShell>
              <AnimatedRoutes />
            </AppShell>
          </AuthProvider>
        </BrowserRouter>
      </QueryClientProvider>
    </ThemeProvider>
  </ErrorBoundary>
);

export default App;
