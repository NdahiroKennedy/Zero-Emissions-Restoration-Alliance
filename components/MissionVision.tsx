import React from 'react';

const TreeIcon = () => (
  <svg className="w-12 h-12 text-muted-green" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
  </svg>
);

const FootprintIcon = () => (
  <svg className="w-12 h-12 text-muted-green" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 21.75c-2.676 0-5.216-.584-7.499-1.632A17.933 17.933 0 0112 21.75zm0 0a17.933 17.933 0 007.499-1.632A17.933 17.933 0 0112 21.75z" />
     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 21.75c-2.676 0-5.216-.584-7.499-1.632A17.933 17.933 0 0112 21.75zm0 0a17.933 17.933 0 007.499-1.632A17.933 17.933 0 0112 21.75zM12 12.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 9a.75.75 0 110-1.5.75.75 0 010 1.5zM12 5.25a.75.75 0 110-1.5.75.75 0 010 1.5z" />
  </svg>
);

const MissionVision: React.FC = () => {
  return (
    <section id="about" className="bg-soft-beige dark:bg-deep-green text-deep-green dark:text-soft-beige py-20 px-6 md:px-12 transition-colors duration-300">
      <div className="container mx-auto text-center max-w-7xl">
        <h2 className="text-4xl font-bold mb-16">Our Mission & Vision</h2>
        <div className="grid md:grid-cols-2 gap-20 md:gap-40 text-left">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <TreeIcon />
            <h3 className="text-3xl font-semibold my-4">Mission</h3>
            <p className="text-lg leading-relaxed">
              To reconnect travel with purpose by turning tourism into a force for environmental restoration and community growth.
            </p>
          </div>
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <FootprintIcon />
            <h3 className="text-3xl font-semibold my-4">Vision</h3>
            <p className="text-lg leading-relaxed">
              A Rwanda where travel helps protect nature, uplifts families, and builds opportunities — proving that sustainable tourism can be both meaningful and inclusive.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;