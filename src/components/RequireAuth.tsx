import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { Leaf } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

// Lightweight guard for any member-only page (currently just /profile).
// Unlike AdminGuard this only checks "is someone signed in" - no allowlist.
const RequireAuth: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading, configured } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div id="auth-loading-state" className="min-h-screen flex items-center justify-center bg-deep-green text-soft-beige px-6">
        <div className="flex flex-col items-center gap-4">
          <Leaf className="w-8 h-8 text-sage animate-pulse" />
          <span className="text-[10px] uppercase font-bold tracking-widest text-sage">Loading your account...</span>
        </div>
      </div>
    );
  }

  if (!configured || !user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <>{children}</>;
};

export default RequireAuth;
