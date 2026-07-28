import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

export default function PrivateRoute({ admin = false }) {
  const { user, isAdmin } = useAuthStore();
  if (!user) return <Navigate to="/login" replace />;
  if (admin && !isAdmin()) return <Navigate to="/" replace />;
  return <Outlet />;
}

