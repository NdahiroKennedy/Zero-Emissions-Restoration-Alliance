import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, Check } from 'lucide-react';
import logo2 from '../../assets/images/logo_2.PNG';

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
      <div className="bg-charcoal-dark border-b border-muted-green py-12">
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
          <Link to="/" aria-label="ZERA home" className="flex items-start group w-fit">
            <img
              id="footer-logo"
              src={logo2}
              alt="ZERA"
              className="h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105 dark:brightness-0 dark:invert"
            />
          </Link>
          <p className="text-sm text-soft-beige/75 leading-relaxed">
            {/* Connecting travelers, old-growth forests, and local village cooperative clusters in Rwanda through zero-emission, life-changing journeys giving back directly. */}
            Live and Travel Carbon Conscious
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
              {/* <span className="leading-tight">Musanze Eco-Hub, RN4 Highway, Volcanoes Region, Rwanda</span> */}
              <span className="leading-tight">Kigali, Rwanda</span>
            </li>
            <li className="flex gap-2.5 items-center">
              <Phone className="w-4 h-4 text-sage shrink-0" />
              <span>+250 784 325 750</span>
            </li>
            <li className="flex gap-2.5 items-center">
              <Mail className="w-4 h-4 text-sage shrink-0" />
              <a href="mailto:ZeroEmissionRestorationAlliance@gmail.com" className="hover:text-sand transition-colors">ZeroEmissionRestorationAlliance@gmail.com</a>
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
