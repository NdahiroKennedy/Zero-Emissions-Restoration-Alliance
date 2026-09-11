import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'motion/react';
import { TreePine, Users, Shield, GraduationCap } from 'lucide-react';

const ImpactCounter: React.FC = () => {
  const stats = [
    { id: 'trees', target: 142500, label: 'Native Trees Planted', icon: TreePine, desc: 'Agroforest buffers in Rwanda', prefix: '', suffix: '+' },
    { id: 'women', target: 320, label: 'Women Supported', icon: Users, desc: 'With continuous living wages', prefix: '', suffix: '+' },
    { id: 'savings', target: 84000, label: 'Community Income Paid', icon: Shield, desc: 'Direct payout without agents', prefix: '$', suffix: '+' },
    { id: 'education', target: 850, label: 'Weekly Students Certified', icon: GraduationCap, desc: 'Trained in regional eco-clubs', prefix: '', suffix: '+' }
  ];

  return (
    <section id="impact-section" className="py-24 bg-obsidian border-t border-muted-green/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-soft-beige">
            The ZERA <span className="text-sand">difference</span> in numbers.
          </h2>
          <p className="text-sm text-soft-beige/70 mt-4 leading-relaxed font-light">
            Every ticket, carbon offset pledge, and e-bike rental translates immediately into direct ledger accounts for local cooperatives and forest stewards.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => {
            return (
              <motion.div
                id={`stat-card-${stat.id}`}
                key={stat.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-forest/80 backdrop-blur-md border border-muted-green/40 p-8 rounded-2xl flex flex-col justify-between hover:border-sand/20 transition-all duration-300 shadow-lg"
              >
                <div>
                  {/* Icon bubble - Corporate Apple style with thin-stroke icon */}
                  <div className="w-10 h-10 rounded-full bg-soft-beige/[0.04] border border-muted-green flex items-center justify-center text-sage mb-6">
                    <stat.icon className="w-4 h-4 text-sage" strokeWidth={1.25} />
                  </div>

                  <span className="text-2xl sm:text-3xl font-bold tracking-tight text-soft-beige font-mono block">
                    {stat.prefix}{stat.target.toLocaleString()}{stat.suffix}
                  </span>
                </div>

                <div>
                  <h3 className="font-semibold text-soft-beige text-sm tracking-tight mt-4">
                    {stat.label}
                  </h3>
                  <p className="text-xs text-soft-beige/60 font-light mt-1">
                    {stat.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ImpactCounter;
