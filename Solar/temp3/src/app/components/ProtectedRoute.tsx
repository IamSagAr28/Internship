import { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth, UserRole } from '../../contexts/AuthContext';

interface ProtectedRouteProps {
  children: ReactNode;
  requiredRole: UserRole | UserRole[];
}

/**
 * Wraps a route so only authenticated users with the correct role can access it.
 * Redirects unauthenticated users to the admin login page.
 * Redirects wrong-role users to their appropriate dashboard.
 */
export function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }

  const allowed = Array.isArray(requiredRole) ? requiredRole : [requiredRole];

  if (!allowed.includes(user.role)) {
    // Send each role to their own dashboard
    if (user.role === 'admin') return <Navigate to="/admin/dashboard" replace />;
    if (user.role === 'marketer') return <Navigate to="/marketer/dashboard" replace />;
    if (user.role === 'telecaller') return <Navigate to="/telecaller/dashboard" replace />;
  }

  return <>{children}</>;
}
