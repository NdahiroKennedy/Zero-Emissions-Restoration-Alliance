import React from 'react';
import { motion } from 'motion/react';
import { Utensils, Compass } from 'lucide-react';

const PersonRunning: React.FC<React.SVGProps<SVGSVGElement>> = ({ strokeWidth = 2, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <circle cx="14.5" cy="4.5" r="1.5" />
    <path d="M13 8.5 10.5 13.5 14.5 16.5 13.5 21" />
    <path d="M10.5 13.5 7 17 4 16.5" />
    <path d="M13 8.5 17 11 19.5 10" />
    <path d="M13 8.5 9.5 9 8 11.5" />
  </svg>
);

const TourismModel: React.FC = () => {
  const steps = [
    {
      icon: PersonRunning,
      title: 'Move',
      description: 'Wellness and Sports'
    },
    {
      icon: Utensils,
      title: 'Gather',
      description: 'Food and Culture'
    },
    {
      icon: Compass,
      title: 'Explore',
      description: 'Nature and Adventure'
    },
    // {
    //   icon: Home,
    //   title: 'Locally Guided Homestays',
    //   description: 'Rest inside certified organic homestays, sharing local family dinners cooked with custom solar stoves, and learning original stories of local wildlife.'
    // }
  ];

  return (
    <section id="tourism-model-section" className="py-24 bg-deep-green text-soft-beige">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-soft-beige">
            How Zero <span className="text-sand">operates</span>.
          </h2>
          <p className="text-sm text-soft-beige/70 mt-4 leading-relaxed">
            By shifting from passive sightseeing to active localized regeneration, our full-circle model ensures that traveler journeys actively repair ecosystems and build long-term local wealth.
          </p>
        </div>

        {/* Steps sequential timeline layout */}
        <div className="relative mt-16">
          {/* Central connecting bar on desktop */}
          <div className="hidden lg:block absolute left-4 right-4 top-1/2 h-[1px] bg-muted-green z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                id={`model-step-${index}`}
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="bg-forest border border-muted-green p-8 rounded-none flex flex-col group hover:border-sand transition-all duration-300 shadow-xl"
              >
                {/* Node bubble - Solid rectangular corporate style with thin-stroke icon */}
                <div className="w-12 h-12 rounded-none bg-charcoal-dark border border-muted-green group-hover:border-sand/40 flex items-center justify-center text-sage group-hover:bg-sand/10 group-hover:text-sand transition-all duration-300 mb-6">
                  <step.icon className="w-5 h-5" strokeWidth={1.25} />
                </div>

                {/* <div className="text-[10px] font-mono tracking-widest uppercase text-sage mb-2">Phase 0{index + 1}</div> */}
                <h3 className="font-sans text-base font-semibold text-soft-beige tracking-tight mb-2">{step.title}</h3>
                <p className="text-xs text-soft-beige/70 leading-relaxed font-light">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TourismModel;
