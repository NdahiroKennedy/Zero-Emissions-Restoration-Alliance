import React from 'react';
import { motion } from 'motion/react';
import { HelpCircle, ShieldCheck, HelpCircle as QuestionIcon, Award } from 'lucide-react';

const DidYouKnow: React.FC = () => {
  const facts = [
    {
      title: 'First to Ban Single-Use Plastic',
      description: 'Rwanda was a global pioneer in conservation by completely banning plastic bags in 2008 and single-use plastic bottles/packaging in 2019.',
      icon: ShieldCheck,
      badge: 'Policy Leader'
    },
    {
      title: 'Umuganda Forest Cover Target',
      description: 'Through mandatory monthly community action (Umuganda), citizens planted millions of trees, enabling Rwanda to reach its target of 30.4% forest cover.',
      icon: Award,
      badge: 'Citizen Action'
    },
    {
      title: 'Eco-System Services Stipends',
      description: 'Instead of fencing off forests, ZERA pioneered payments for ecosystem services. Farmers who protect newly planted trees receive direct quarterly stipends.',
      icon: QuestionIcon,
      badge: 'ZERA Innovation'
    }
  ];

  return (
    <section id="did-you-know-section" className="py-24 bg-deep-green border-y border-muted-green/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-20">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold tracking-tight text-soft-beige">
            Rwanda leads the world in <span className="text-sand">ecological action</span>.
          </h2>
          <p className="text-sm text-soft-beige/60 leading-relaxed mt-4 font-light">
            Our initiative sits on a solid foundation of nationwide ecological rules and active citizen stewardship, turning local travels into immediate climate-positive support structures.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {facts.map((fact, index) => (
            <motion.div
              id={`fact-card-${index}`}
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-forest border border-muted-green hover:border-sand p-8 rounded-none transition-all duration-300 flex flex-col justify-between group hover:shadow-2xl hover:-translate-y-0.5"
            >
              <div>
                <span className="inline-block text-[9px] font-semibold tracking-widest uppercase text-sand bg-sand/10 border border-sand/20 px-3 py-1 rounded-none mb-6">
                  {fact.badge}
                </span>
                
                <h3 className="text-lg font-semibold text-soft-beige tracking-tight mb-3 flex items-center gap-2.5">
                  <fact.icon className="w-5 h-5 text-sand group-hover:scale-110 transition-transform" strokeWidth={1.25} />
                  {fact.title}
                </h3>
                
                <p className="text-sm text-soft-beige/70 leading-relaxed font-light">
                  {fact.description}
                </p>
              </div>

              <div className="border-t border-muted-green mt-8 pt-4 flex justify-between items-center text-[10px] uppercase font-mono tracking-widest text-sage">
                <span>Direct Impact Mode</span>
                <span className="text-sand group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DidYouKnow;
