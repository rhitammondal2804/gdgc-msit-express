import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { user, isAdmin, loading } = useAuth();

  if (loading) return <p className="page-status">Checking your ticket…</p>;
  if (!user) return <Navigate to={adminOnly ? '/admin-login' : '/login'} replace />;
  if (adminOnly && !isAdmin) return <Navigate to="/" replace />;

  return children;
}
