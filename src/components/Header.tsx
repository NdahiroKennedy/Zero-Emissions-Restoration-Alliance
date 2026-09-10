import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, Leaf } from 'lucide-react';

interface HeaderProps {
  toggleTheme: () => void;
  isDarkMode: boolean;
}

const Header: React.FC<HeaderProps> = ({ toggleTheme, isDarkMode }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on page transition
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/focus-areas', label: 'Our Work' },
    { path: '/get-involved', label: 'Get Involved' },
    { path: '/contact', label: 'Contact Us' }
  ];

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-deep-green border-b border-muted-green py-3 shadow-xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link 
          id="logo-link"
          to="/" 
          className="flex items-center gap-2.5 text-soft-beige hover:text-sand transition-colors group"
        >
          <div className="relative w-9 h-9 flex items-center justify-center">
            {/* Custom high-end Cupertino style vector logo */}
            <svg 
              className="w-full h-full text-sand group-hover:scale-105 transition-all duration-300" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="1.25" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeOpacity="0.12" />
              <path d="M12 22V2" strokeWidth="0.75" strokeDasharray="2 2" strokeOpacity="0.3" />
              <path d="M22 12H2" strokeWidth="0.75" strokeDasharray="2 2" strokeOpacity="0.3" />
              {/* Symmetrical environment leaf design */}
              <path d="M12 2C12 2 18 8 18 12.5C18 17 12 22 12 22C12 22 6 17 6 12.5C6 8 12 2" fill="url(#logo-radial-grad)" strokeWidth="1.25" />
              <path d="M12 5C12 5 15 9.5 15 12.5C15 15.5 12 19 12 19" strokeWidth="1" strokeOpacity="0.7" />
              <path d="M12 22C12 22 15 17 15 12.5" strokeWidth="1" strokeOpacity="0.5" />
              <path d="M12 22C12 22 9 17 9 12.5" strokeWidth="1" strokeOpacity="0.5" />
              <defs>
                <radialGradient id="logo-radial-grad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#D9A05B" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#D9A05B" stopOpacity="0" />
                </radialGradient>
              </defs>
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight leading-none text-white">ZERA</span>
            <span className="text-[8.5px] uppercase tracking-widest text-sage font-medium mt-0.5">People & Planet</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav id="desktop-nav" className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              id={`nav-link-${link.label.toLowerCase().replace(' ', '-')}`}
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-semibold tracking-wide transition-all duration-200 relative py-1 hover:text-sand ${
                  isActive 
                    ? 'text-sand font-bold' 
                    : 'text-soft-beige/80'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[2.5px] bg-sand rounded-none animate-fade-in" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Header Actions */}
        <div className="hidden md:flex items-center gap-4">
          {/* Quick Button */}
          <Link
            id="header-cta"
            to="/get-involved"
            className="px-5 py-2 rounded-none border border-muted-green text-soft-beige bg-forest hover:bg-muted-green hover:border-sand transition-all duration-300 text-xs font-bold tracking-wider uppercase active:scale-95"
          >
            Plant a Tree
          </Link>

          {/* Theme Toggler */}
          <button
            id="theme-toggle-btn"
            onClick={toggleTheme}
            className="p-2.5 rounded-none border border-transparent hover:border-muted-green hover:bg-forest text-soft-beige hover:text-sand transition-colors cursor-pointer"
            aria-label="Toggle Theme"
          >
            {isDarkMode ? <Sun className="w-5 h-5 text-sand animate-pulse" /> : <Moon className="w-5 h-5 text-soft-beige" />}
          </button>
        </div>

        {/* Mobile Header Actions */}
        <div className="flex items-center gap-3 md:hidden">
          {/* Theme Toggler Mobile */}
          <button
            id="theme-toggle-btn-mobile"
            onClick={toggleTheme}
            className="p-2 rounded-none hover:bg-forest/50 text-soft-beige transition-colors"
            aria-label="Toggle Theme"
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-sand" /> : <Moon className="w-4 h-4 text-soft-beige" />}
          </button>

          {/* Hamburger Icon */}
          <button
            id="mobile-menu-hamburger"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-none text-soft-beige hover:bg-forest/50 transition-colors"
            aria-label="Toggle Mobile Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer (Overlay & Drawer Panel) */}
      <div
        id="mobile-menu-overlay"
        className={`fixed inset-0 top-[60px] bg-obsidian/70 backdrop-blur-sm transition-opacity duration-300 z-40 md:hidden ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <div
          id="mobile-menu-drawer"
          className={`absolute top-0 right-0 w-[280px] h-[calc(100vh-60px)] bg-charcoal-dark border-l border-muted-green/20 p-6 flex flex-col justify-between transition-transform duration-300 shadow-2xl ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-col gap-6">
            <span className="text-[10px] uppercase tracking-widest text-sage border-b border-muted-green/20 pb-2">Navigation Map</span>
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <NavLink
                  id={`mobile-nav-link-${link.label.toLowerCase().replace(' ', '-')}`}
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `text-base font-semibold tracking-wide py-1 text-left block border-l-2 pl-3 transition-colors ${
                      isActive
                        ? 'border-sand text-sand font-bold'
                        : 'border-transparent text-soft-beige/80 hover:text-sand'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="flex flex-col gap-4">
            <Link
              id="mobile-menu-cta"
              to="/get-involved"
              className="w-full text-center py-3 bg-sand hover:bg-sand/90 text-[#071C11] font-semibold tracking-tight rounded-none transition-colors text-sm shadow-md"
            >
              Support Our Mission
            </Link>
            <div className="text-center text-[10px] text-sage">
              © 2026 ZERA Initiative Rwanda.
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
