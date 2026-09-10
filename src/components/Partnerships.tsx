import React from 'react';
import { motion } from 'motion/react';
import { PARTNERS } from '../data';
import { Star, ShieldCheck } from 'lucide-react';

const Partnerships: React.FC = () => {
  return (
    <section id="partnerships-section" className="py-24 bg-charcoal-dark border-t border-muted-green/10">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-soft-beige">
            Thriving <span className="text-sand">alliances</span> on the ground.
          </h2>
          <p className="text-sm text-soft-beige/70 mt-4 leading-relaxed font-light">
            We do not create parallel systems. We partner directly with registered, community-owned cooperatives to funnel technology, training, and travelers straight to their doorstep.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {PARTNERS.map((partner, index) => (
            <motion.div
              id={`partner-card-${partner.id}`}
              key={partner.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-forest/15 backdrop-blur-sm border border-muted-green/20 p-8 rounded-3xl flex flex-col justify-between group hover:border-sand/40 transition-all duration-300 shadow-lg"
            >
              <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start text-center sm:text-left">
                {/* Logo Frame */}
                <div className="w-20 h-20 bg-forest rounded-2xl border border-muted-green/30 p-2 overflow-hidden shrink-0">
                  <img
                    id={`partner-logo-${partner.id}`}
                    src={partner.logo}
                    alt={partner.name}
                    className="w-full h-full object-cover rounded-xl grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                </div>

                <div>
                  <h3 className="font-sans text-lg font-bold text-soft-beige tracking-wide flex items-center justify-center sm:justify-start gap-2">
                    {partner.name} 
                    <Star className="w-4 h-4 text-sand fill-sand animate-pulse" />
                  </h3>
                  <p className="text-xs text-soft-beige/75 leading-relaxed mt-2.5 font-light">
                    {partner.description}
                  </p>
                </div>
              </div>

              <div className="border-t border-muted-green/10 mt-8 pt-4 flex items-center justify-between text-[10px] uppercase font-bold tracking-wider text-sage">
                <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-sage" /> Certified Partner</span>
                <span className="text-sand">Active Program</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partnerships;
