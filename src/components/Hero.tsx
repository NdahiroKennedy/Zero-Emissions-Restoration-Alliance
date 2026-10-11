import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Leaf, HelpCircle } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="hero-section" className="on-media relative min-h-[100vh] flex items-center justify-center pt-24 overflow-hidden bg-obsidian">
      {/* Background Graphic Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/40 via-deep-green/60 to-deep-green z-10" />
        <img
          id="hero-bg-img"
          src="https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&w=1920&q=80"
          alt="Rwanda Highland Rainforest"
          className="w-full h-full object-cover scale-105 animate-[subtle-zoom_20s_infinite_alternate]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-20 text-center flex flex-col items-center">

        {/* Display Typography Title */}
        <motion.h1
          id="hero-headline"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-serif text-4xl sm:text-6xl md:text-7xl font-semibold text-soft-beige tracking-tight leading-[1.1] max-w-4xl"
        >
          The People and Planet Way<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sand via-sage to-soft-beige italic font-medium">
            {/* Planet Way */}
          </span>
        </motion.h1>

        {/* Description Subtext */}
        <motion.p
          id="hero-subtext"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-base sm:text-lg md:text-xl text-soft-beige/80 leading-relaxed max-w-2xl mt-6 font-light"
        >
          {/* We connect slow travelers, native forests, and local women-led cooperatives in Rwanda through regenerative, localized journeys that lock in carbon and fund community-owned livelihoods. */}
          Sustainable tourism for nature restoration and strengthened local livelihoods.
        </motion.p>

        {/* Action Triggers */}
        <motion.div
          id="hero-cta-container"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 mt-10 w-full sm:w-auto"
        >
          <Link
            id="hero-primary-cta"
            to="/tourism"
            className="px-8 py-3.5 bg-soft-beige hover:bg-white text-deep-green font-semibold tracking-tight rounded-none transition-all duration-300 flex items-center justify-center gap-2 shadow-xl active:scale-95 text-sm"
          >
            Start Your Zero Experience <ArrowRight className="w-4 h-4 text-deep-green" strokeWidth={1.5} />
          </Link>
          <Link
            id="hero-secondary-cta"
            to="/focus-areas"
            className="px-8 py-3.5 bg-forest border border-muted-green hover:border-sand text-soft-beige hover:text-sand font-semibold tracking-tight rounded-none transition-all duration-300 text-sm active:scale-95"
          >
            Explore Our Programs
          </Link>
        </motion.div>

      </div>

      <style>{`
        @keyframes subtle-zoom {
          0% { transform: scale(1.02); }
          100% { transform: scale(1.08); }
        }
        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
