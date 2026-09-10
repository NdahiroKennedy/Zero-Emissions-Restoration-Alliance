import React, { useState, useEffect } from 'react';

const facts = [
  'One mature tree can absorb up to 48 pounds of CO₂ each year.',
  'Sustainable tourism creates three times more local income than mass tourism.',
  'Forests provide 75% of the world’s freshwater.',
  'Every minute, we lose an area of forest the size of 27 soccer fields.',
];

const DidYouKnow: React.FC = () => {
  const [currentFactIndex, setCurrentFactIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentFactIndex((prevIndex) => (prevIndex + 1) % facts.length);
        setIsVisible(true);
      }, 500); // fade out duration
    }, 5000); // 5 seconds per fact

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-deep-green py-20 px-6 md:px-12">
      <div className="container mx-auto text-center max-w-3xl">
        <h2 className="text-4xl font-bold mb-8">Did You Know?</h2>
        <div className="bg-muted-green p-8 rounded-lg min-h-[120px] flex items-center justify-center">
          <p className={`text-2xl italic text-soft-beige transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            {facts[currentFactIndex]}
          </p>
        </div>
      </div>
    </section>
  );
};

export default DidYouKnow;
