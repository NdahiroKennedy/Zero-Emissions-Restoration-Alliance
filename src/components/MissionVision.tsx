import React from 'react';
import { motion } from 'motion/react';
import { Compass, Eye, ShieldCheck, Heart } from 'lucide-react';

const MissionVision: React.FC = () => {
  return (
    <section id="mission-vision-section" className="py-24 bg-deep-green border-t border-muted-green/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-16">
          
          {/* Mission Card */}
          <motion.div
            id="mission-card"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-forest border border-muted-green hover:border-sand p-10 rounded-none flex flex-col justify-between hover:shadow-2xl transition-all duration-300"
          >
            <div>
              <div className="w-12 h-12 bg-charcoal-dark rounded-none border border-muted-green flex items-center justify-center text-sand mb-8">
                <Compass className="w-5 h-5 text-sand" strokeWidth={1.25} />
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-soft-beige animate-fade-in">
                Our Mission
              </h3>
              <p className="text-sm sm:text-base text-soft-beige/70 leading-relaxed font-light mt-4">
                To co-create zero-emission organic corridors and direct community revenue systems in Rwanda. We build circular supply chains that convert nature-based tourism into continuous conservation wages, sovereign female empowerment, and habitat protection.
              </p>
            </div>
            
            <div className="border-t border-muted-green mt-10 pt-6">
              <span className="text-[10px] uppercase font-mono tracking-widest text-sage block mb-3">Core Pillars</span>
              <div className="flex flex-wrap gap-2">
                <span className="text-[10px] px-3 py-1 bg-charcoal-dark border border-muted-green rounded-none text-soft-beige font-light">Reforestation</span>
                <span className="text-[10px] px-3 py-1 bg-charcoal-dark border border-muted-green rounded-none text-soft-beige font-light">Cooperative Equity</span>
                <span className="text-[10px] px-3 py-1 bg-charcoal-dark border border-muted-green rounded-none text-soft-beige font-light">Zero Fossil Fuel</span>
              </div>
            </div>
          </motion.div>

          {/* Vision Card */}
          <motion.div
            id="vision-card"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-forest border border-muted-green hover:border-sand p-10 rounded-none flex flex-col justify-between hover:shadow-2xl transition-all duration-300"
          >
            <div>
              <div className="w-12 h-12 bg-charcoal-dark rounded-none border border-muted-green flex items-center justify-center text-sand mb-8">
                <Eye className="w-5 h-5 text-sand" strokeWidth={1.25} />
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-soft-beige animate-fade-in">
                Our Vision
              </h3>
              <p className="text-sm sm:text-base text-soft-beige/70 leading-relaxed font-light mt-4">
                A robust, sustainable, and climate-positive Rwanda where grassroots rural villages stand as sovereign, proud, and highly compensated guardians of critical tropical buffers, while introducing travelers to the sheer, quiet wonder of a carbon-free land.
              </p>
            </div>

            <div className="border-t border-muted-green mt-10 pt-6">
              <span className="text-[10px] uppercase font-mono tracking-widest text-sage block mb-3">Target Milestones</span>
              <div className="flex flex-wrap gap-2">
                <span className="text-[10px] px-3 py-1 bg-charcoal-dark border border-muted-green rounded-none text-soft-beige font-light">1 Million Trees</span>
                <span className="text-[10px] px-3 py-1 bg-charcoal-dark border border-muted-green rounded-none text-soft-beige font-light">1,500 Local Hand Families</span>
                <span className="text-[10px] px-3 py-1 bg-charcoal-dark border border-muted-green rounded-none text-soft-beige font-light">100% Electric Fleets</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default MissionVision;
