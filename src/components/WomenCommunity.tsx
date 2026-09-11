import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Heart, Landmark, ShieldCheck } from 'lucide-react';

const WomenCommunity: React.FC = () => {
  return (
    <section id="women-community-section" className="py-24 bg-deep-green text-soft-beige relative overflow-hidden">
      {/* Background Graphic Accents */}
      <div className="absolute right-0 top-0 w-96 h-96 bg-sage/5 opacity-[0.02] rounded-full blur-3xl" />
      <div className="absolute left-0 bottom-0 w-96 h-96 bg-sand/5 opacity-[0.02] rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-center">
          
          {/* Left Column Description */}
          <div className="lg:col-span-7">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-soft-beige leading-tight">
              Empowering the heart of <br />
              <span className="text-sand">Rwandan communities</span>.
            </h2>
            
            <p className="text-sm sm:text-base text-soft-beige/70 leading-relaxed font-light mt-6">
              Rwandan women carry our cultural history in their fingers. In rural regions around Musanze and Lake Kivu, we organize cooperative hubs where certified weavers teach slow-craft Agaseke weaving directly to eco-travelers. 
            </p>
            <p className="text-sm text-soft-beige/60 leading-relaxed font-light mt-4">
              Instead of standard booking outlets taking up to 70% commission, ZERA guarantees 100% middle-agent-free ledger accounts. We establish mobile banking wallets for all cooperative families, converting cultural passion into direct healthcare covers, school requirements, and localized sovereign wealth.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
              <div id="coop-benefit-1" className="flex gap-3.5 items-start">
                <div className="w-10 h-10 rounded-none bg-forest border border-muted-green flex items-center justify-center text-sand shrink-0">
                  <Heart className="w-4 h-4 text-sand" strokeWidth={1.25} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm tracking-tight text-soft-beige">Sovereign Living Wage</h4>
                  <p className="text-xs text-soft-beige/60 mt-1 font-light">Direct wages that are 2.5x higher than default rural outputs, supporting entire family clusters.</p>
                </div>
              </div>

              <div id="coop-benefit-2" className="flex gap-3.5 items-start">
                <div className="w-10 h-10 rounded-none bg-forest border border-muted-green flex items-center justify-center text-sand shrink-0">
                  <Landmark className="w-4 h-4 text-sand" strokeWidth={1.25} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm tracking-tight text-soft-beige">Mituelle de Santé Cover</h4>
                  <p className="text-xs text-soft-beige/60 mt-1 font-light">Ensuring every partner artisan and coffee grader has fully pre-paid annual health cover accounts.</p>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <Link
                id="coop-join-cta"
                to="/get-involved"
                className="inline-flex items-center gap-2 px-6 py-3 bg-terracotta hover:bg-terracotta/90 text-white text-xs font-semibold rounded-none shadow-md active:scale-95 transition-all text-center tracking-tight"
              >
                Join an Artisan Weaving Workshop
              </Link>
            </div>
          </div>

          {/* Right Column Layout Showcase Card */}
          <div className="lg:col-span-5">
            <motion.div
              id="women-community-panel"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-forest border border-muted-green rounded-none p-8 relative"
            >
              <div className="absolute top-4 right-4 bg-sand/10 border border-sand/20 text-sand text-[9px] font-semibold uppercase tracking-widest px-3 py-1 rounded-none flex items-center gap-1.5 animate-fade-in">
                <ShieldCheck className="w-3.5 h-3.5 animate-pulse" strokeWidth={1.25} /> Direct Fair-Trade Ledger
              </div>

              <div className="flex flex-col gap-6 pt-6">
                <div className="rounded-none overflow-hidden shadow-2xl h-[240px] border border-muted-green">
                  <img
                    id="artisan-showcase-img"
                    src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&w=800&q=80"
                    alt="Rwandan Weaving Cooperative Artisan"
                    className="w-full h-full object-cover grayscale brightness-90 hover:grayscale-0 transition-all duration-500 hover:scale-105"
                  />
                </div>

                <div className="text-center">
                  <blockquote className="font-sans text-sm text-soft-beige/70 font-light leading-relaxed">
                    "Through ZERA’s fair ledger, I purchased our cooperative’s solar loom. We now dye organic sisal safely at night without charcoal smoke inside our cooperative house."
                  </blockquote>
                  <cite className="block text-[10px] uppercase font-mono tracking-widest text-sage mt-5 not-italic">
                    — Rachel Mukamana, Master Weaver
                  </cite>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WomenCommunity;
