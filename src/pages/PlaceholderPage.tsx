import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, ArrowLeft } from 'lucide-react';

const PlaceholderPage: React.FC = () => {
  return (
    <div id="placeholder-page" className="min-h-screen flex items-center justify-center bg-deep-green text-soft-beige px-6">
      <div className="max-w-md w-full bg-forest border border-muted-green rounded-none p-8 sm:p-10 text-center flex flex-col items-center gap-6 shadow-2xl">
        <div className="w-16 h-16 rounded-none bg-charcoal-dark border border-muted-green flex items-center justify-center text-sand">
          <Leaf className="w-8 h-8 text-sage hover:rotate-12 transition-transform" />
        </div>

        <div className="flex flex-col">
          <h1 className="font-serif text-3xl font-bold text-soft-beige">Under Conservation</h1>
          <span className="text-[10px] uppercase font-bold tracking-widest text-sand mt-2">ZERA Living Library</span>
        </div>

        <p className="text-xs text-soft-beige/75 leading-relaxed font-light">
          This specific program wing is actively undergoing field vetting and ecological drafting by our conservation specialists. Please check back next quarter.
        </p>

        <div className="mt-4 w-full">
          <Link
            id="placeholder-back-btn"
            to="/"
            className="w-full py-3.5 bg-terracotta hover:bg-terracotta/90 text-soft-beige text-xs font-bold uppercase tracking-wider rounded-none transition-colors flex items-center justify-center gap-2 active:scale-95"
          >
            <ArrowLeft className="w-4 h-4" /> Return to Home View
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PlaceholderPage;
