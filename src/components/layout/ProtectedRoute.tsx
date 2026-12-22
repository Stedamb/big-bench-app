import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { PageLoader } from "@/components/layout/AppShell";
import { useAuth } from "@/contexts/AuthContext";

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { user, loading } = useAuth();
  const { pathname } = useLocation();

  if (loading) return <PageLoader />;
  if (!user) return <Navigate to="/auth" replace state={{ from: pathname }} />;
  return <>{children}</>;
};

export default ProtectedRoute;
