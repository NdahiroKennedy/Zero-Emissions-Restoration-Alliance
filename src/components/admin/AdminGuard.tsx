import React from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { Leaf, ShieldAlert } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

// Gates everything under /admin. Access is controlled entirely by the
// admins/{email} Firestore collection (see firestore.rules) - there is no
// separate "role" flag in Auth, so this is the single source of truth.
const AdminGuard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading, isAdmin, adminLoading, configured } = useAuth();
  const location = useLocation();

  if (loading || (user && adminLoading)) {
    return (
      <div id="admin-loading-state" className="min-h-screen flex items-center justify-center bg-deep-green text-soft-beige px-6">
        <div className="flex flex-col items-center gap-4">
          <Leaf className="w-8 h-8 text-sage animate-pulse" />
          <span className="text-[10px] uppercase font-bold tracking-widest text-sage">Verifying access...</span>
        </div>
      </div>
    );
  }

  if (!configured || !user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (!isAdmin) {
    return (
      <div id="admin-unauthorized-state" className="min-h-screen flex items-center justify-center bg-deep-green text-soft-beige px-6">
        <div className="max-w-md w-full bg-forest border border-muted-green rounded-none p-8 sm:p-10 text-center flex flex-col items-center gap-6 shadow-2xl">
          <div className="w-16 h-16 rounded-none bg-charcoal-dark border border-terracotta/50 flex items-center justify-center text-terracotta">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <div className="flex flex-col">
            <h1 className="font-serif text-2xl font-bold text-soft-beige">Restricted Area</h1>
            <span className="text-[10px] uppercase font-bold tracking-widest text-sand mt-2">Admin Access Only</span>
          </div>
          <p className="text-xs text-soft-beige/75 leading-relaxed font-light">
            {user.email} isn't on the ZERA admin allowlist. If this should be an admin account, ask an existing
            admin to add your email in the Firestore <code className="font-mono">admins</code> collection.
          </p>
          <Link
            id="admin-unauthorized-back-btn"
            to="/"
            className="w-full py-3.5 bg-terracotta hover:bg-terracotta/90 text-soft-beige text-xs font-bold uppercase tracking-wider rounded-none transition-colors active:scale-95"
          >
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

export default AdminGuard;
