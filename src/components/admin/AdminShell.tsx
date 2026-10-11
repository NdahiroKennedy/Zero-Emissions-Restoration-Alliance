import React from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import { LayoutDashboard, CalendarCheck, HeartHandshake, Gauge, Sparkles, Compass, Users2, Map as MapIcon, ExternalLink, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const navLinks = [
  { path: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { path: '/admin/bookings', label: 'Bookings', icon: CalendarCheck, end: false },
  { path: '/admin/volunteers', label: 'Volunteers', icon: HeartHandshake, end: false },
  { path: '/admin/scores', label: 'Score Insights', icon: Gauge, end: false },
  { path: '/admin/projects', label: 'Projects', icon: Sparkles, end: false },
  { path: '/admin/safaris', label: 'Safaris', icon: Compass, end: false },
  { path: '/admin/tourism', label: 'Tourism Packages', icon: MapIcon, end: false },
  { path: '/admin/guides', label: 'Guides', icon: Users2, end: false },
];

// Shared chrome for every /admin/* page - sidebar + top bar - kept visually
// consistent with the public site (same tokens: bg-forest, border-muted-green,
// text-sand/sage, rounded-none) but laid out as an operational dashboard.
const AdminShell: React.FC = () => {
  const { user, logOut } = useAuth();

  return (
    <div id="admin-shell" className="min-h-screen bg-deep-green text-soft-beige flex flex-col lg:flex-row pt-28">
      {/* Sidebar */}
      <aside id="admin-sidebar" className="lg:w-64 shrink-0 bg-charcoal-dark border-b lg:border-b-0 lg:border-r border-muted-green flex flex-col">
        <div className="px-6 py-6 border-b border-muted-green/40">
          <span className="text-[10px] uppercase font-bold tracking-widest text-sage block">ZERA</span>
          <h1 className="font-serif text-xl font-bold text-sand mt-0.5">Admin Console</h1>
        </div>

        <nav className="flex-1 flex flex-row lg:flex-col gap-1 p-3 overflow-x-auto lg:overflow-visible">
          {navLinks.map((link) => (
            <NavLink
              id={`admin-nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
              key={link.path}
              to={link.path}
              end={link.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors border ${
                  isActive
                    ? 'bg-forest border-sand text-sand'
                    : 'bg-transparent border-transparent text-soft-beige/70 hover:text-sand hover:border-muted-green'
                }`
              }
            >
              <link.icon className="w-4 h-4 shrink-0" />
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-3 border-t border-muted-green/40 flex flex-col gap-1">
          <Link
            id="admin-view-site-link"
            to="/"
            className="flex items-center gap-3 px-4 py-3 text-xs font-bold uppercase tracking-wider text-soft-beige/70 hover:text-sand transition-colors"
          >
            <ExternalLink className="w-4 h-4 shrink-0" /> View Live Site
          </Link>
          <button
            id="admin-sign-out-btn"
            onClick={() => { void logOut(); }}
            className="flex items-center gap-3 px-4 py-3 text-xs font-bold uppercase tracking-wider text-soft-beige/70 hover:text-terracotta transition-colors text-left"
          >
            <LogOut className="w-4 h-4 shrink-0" /> Sign Out
          </button>
          <div className="px-4 pt-2 text-[10px] text-soft-beige/40 truncate" title={user?.email ?? ''}>
            {user?.email}
          </div>
        </div>
      </aside>

      {/* Content */}
      <main id="admin-content" className="flex-1 min-w-0 px-6 sm:px-10 py-10">
        <div className="max-w-6xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminShell;
