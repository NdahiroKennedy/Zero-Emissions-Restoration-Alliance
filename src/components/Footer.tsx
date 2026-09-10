import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Mail, Phone, MapPin, Send, Check } from 'lucide-react';

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 8000);
    }
  };

  return (
    <footer id="main-footer" className="bg-obsidian text-soft-beige mt-20 border-t border-muted-green">
      {/* Top Banner section */}
      <div className="bg-[#05160D] border-b border-muted-green py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-sand tracking-tight">Stay connected with our ecological journey</h3>
            <p className="text-sm text-soft-beige/70 mt-1.5">Receive monthly stories of reforestation, women cooperatives, and green ventures in Rwanda.</p>
          </div>
          <form id="footer-newsletter-form" onSubmit={handleSubscribe} className="flex gap-2 max-w-md md:w-full md:ml-auto">
            <input
              id="newsletter-email-input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="px-4 py-3 bg-forest border border-muted-green hover:border-sand rounded-none text-soft-beige placeholder-soft-beige/40 text-sm focus:outline-none focus:ring-1 focus:ring-sand/60 w-full"
              required
            />
            <button
              id="newsletter-submit-btn"
              type="submit"
              disabled={subscribed}
              className={`px-5 py-3 rounded-none font-semibold text-sm tracking-wide transition-all duration-300 flex items-center justify-center gap-2 shrink-0 ${
                subscribed 
                  ? 'bg-sage text-deep-green' 
                  : 'bg-terracotta hover:bg-terracotta/90 text-soft-beige cursor-pointer active:scale-95'
              }`}
            >
              {subscribed ? (
                <>
                  <Check className="w-4 h-4" /> Joined!
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" /> Subscribe
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Main footer contents */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand Column */}
        <div className="flex flex-col gap-4">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="relative w-8 h-8 flex items-center justify-center">
              {/* Duplicate custom high-end vector logo */}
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
                <path d="M12 2C12 2 18 8 18 12.5C18 17 12 22 12 22C12 22 6 17 6 12.5C6 8 12 2" fill="url(#footer-logo-grad)" strokeWidth="1.25" />
                <path d="M12 5C12 5 15 9.5 15 12.5C15 15.5 12 19 12 19" strokeWidth="1" strokeOpacity="0.7" />
                <defs>
                  <radialGradient id="footer-logo-grad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#D9A05B" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#D9A05B" stopOpacity="0" />
                  </radialGradient>
                </defs>
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-white leading-none">ZERA</span>
              <span className="text-[8px] uppercase tracking-widest text-sage font-medium mt-0.5">People & Planet</span>
            </div>
          </Link>
          <p className="text-sm text-soft-beige/75 leading-relaxed">
            Connecting travelers, old-growth forests, and local village cooperative clusters in Rwanda through zero-emission, life-changing journeys giving back directly.
          </p>
        </div>

        {/* Focus Areas Column */}
        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-bold tracking-wider uppercase text-sand border-b border-muted-green/20 pb-1">Our Programs</h4>
          <ul className="flex flex-col gap-2 text-sm text-soft-beige/80">
            <li>
              <Link to="/focus-areas?tab=biodiversity-restoration" className="hover:text-sand transition-colors">
                Forest & Biodiversity
              </Link>
            </li>
            <li>
              <Link to="/focus-areas?tab=women-cooperatives" className="hover:text-sand transition-colors">
                Women Cooperative Links
              </Link>
            </li>
            <li>
              <Link to="/focus-areas?tab=sustainable-tourism" className="hover:text-sand transition-colors">
                Carbon-Free Safaris
              </Link>
            </li>
            <li>
              <Link to="/focus-areas?tab=community-education" className="hover:text-sand transition-colors">
                Youth Eco-Clubs
              </Link>
            </li>
          </ul>
        </div>

        {/* Quick Links Column */}
        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-bold tracking-wider uppercase text-sand border-b border-muted-green/20 pb-1">Quick Links</h4>
          <ul className="flex flex-col gap-2 text-sm text-soft-beige/80">
            <li><Link to="/" className="hover:text-sand transition-colors">Home Landing</Link></li>
            <li><Link to="/focus-areas" className="hover:text-sand transition-colors">Comprehensive Projects</Link></li>
            <li><Link to="/get-involved" className="hover:text-sand transition-colors">Join & Support</Link></li>
            <li><Link to="/contact" className="hover:text-sand transition-colors">Contact & Location</Link></li>
          </ul>
        </div>

        {/* Contact Info Column */}
        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-bold tracking-wider uppercase text-sand border-b border-muted-green/20 pb-1">Contact Office</h4>
          <ul className="flex flex-col gap-3.5 text-sm text-soft-beige/80">
            <li className="flex gap-2.5 items-start">
              <MapPin className="w-5 h-5 text-sage shrink-0 mt-0.5" />
              <span className="leading-tight">Musanze Eco-Hub, RN4 Highway, Volcanoes Region, Rwanda</span>
            </li>
            <li className="flex gap-2.5 items-center">
              <Phone className="w-4 h-4 text-sage shrink-0" />
              <span>+250 788 123 456</span>
            </li>
            <li className="flex gap-2.5 items-center">
              <Mail className="w-4 h-4 text-sage shrink-0" />
              <a href="mailto:info@zeratours.org" className="hover:text-sand transition-colors">info@zeratours.org</a>
            </li>
          </ul>
        </div>
      </div>

      {/* Ground Bar */}
      <div className="bg-charcoal-dark border-t border-muted-green/10 py-6 text-xs text-soft-beige/50 text-center">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© 2026 ZERA Foundation Rwanda. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-soft-beige transition-colors">Environmental Policy</a>
            <a href="#" className="hover:text-soft-beige transition-colors">Traveler Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
