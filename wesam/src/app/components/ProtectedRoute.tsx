import { Navigate, Outlet, useLocation } from 'react-router';
import { useAuth } from '../contexts/AuthContext';

interface ProtectedRouteProps {
  requiredRole: 'student' | 'company';
}

export function ProtectedRoute({ requiredRole }: ProtectedRouteProps) {
  const { isAuthenticated, role } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    const loginPath = requiredRole === 'company' ? '/auth/company' : '/auth/student';
    return <Navigate to={loginPath} state={{ from: location }} replace />;
  }

  if (role !== requiredRole) {
    const redirect = role === 'company' ? '/company' : '/student';
    return <Navigate to={redirect} replace />;
  }

  return <Outlet />;
}
