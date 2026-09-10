import React, { useState, useEffect, useRef } from 'react';

// A single counter item component
interface CounterItemProps {
  value: number;
  label: string;
}

const CounterItem: React.FC<CounterItemProps> = ({ value, label }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const duration = 2000; // 2 seconds animation

  const formatNumber = (num: number) => {
    return num.toLocaleString();
  };
  
  useEffect(() => {
    let observer: IntersectionObserver;
    const currentRef = ref.current;

    const startCountUp = () => {
        let start = 0;
        const end = value;
        
        if (start === end) {
            setCount(end);
            return;
        }

        let startTime = Date.now();

        const timer = () => {
            const now = Date.now();
            const progress = Math.min((now - startTime) / duration, 1);
            const currentNum = Math.floor(progress * (end - start) + start);
            setCount(currentNum);
            if (progress < 1) {
                requestAnimationFrame(timer);
            }
        };
        requestAnimationFrame(timer);
    }

    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startCountUp();
          if (currentRef) {
            observer.unobserve(currentRef);
          }
        }
      },
      { threshold: 0.5 } // Trigger when 50% of the element is visible
    );

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if(currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [value]);

  return (
    <div ref={ref} className="text-center p-4 min-w-[160px]">
      <p className="text-5xl md:text-6xl font-bold text-deep-green dark:text-soft-beige tracking-tighter transition-colors duration-300">
        {formatNumber(count)}
      </p>
      <p className="text-lg text-muted-green dark:text-muted-green mt-2 font-medium">{label}</p>
    </div>
  );
};


const ImpactCounter: React.FC = () => {
  // Impact Data Configuration
  const treesPlanted = 0;
  const mothersEmpowered = 6;
  const childrenSupported = 11;
  const communitiesActive = 1;

  // Calculation: ~22kg of CO2 absorbed per mature tree per year
  const co2Absorbed = Math.floor(treesPlanted * 22);

  const impactStats = [
    { value: treesPlanted, label: 'Trees Planted' },
    { value: co2Absorbed, label: 'Kg CO₂ Absorbed' },
    { value: mothersEmpowered, label: 'Mothers Empowered' },
    { value: childrenSupported, label: 'Children Supported' },
    { value: communitiesActive, label: 'Community Active' },
  ];

  return (
    <section id="impact" className="bg-soft-beige dark:bg-deep-green py-20 px-6 md:px-12 transition-colors duration-300">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold text-center mb-12 text-deep-green dark:text-soft-beige">Our Impact in Numbers</h2>
        <div className="flex flex-wrap justify-center gap-12 md:gap-16">
          {impactStats.map(stat => (
            <CounterItem key={stat.label} value={stat.value} label={stat.label} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactCounter;