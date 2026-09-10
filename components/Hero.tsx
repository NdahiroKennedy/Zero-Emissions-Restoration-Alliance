import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center text-white">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/assets/images/hero-bg.jpg')" }}></div>
      <div className="absolute inset-0 bg-black/50"></div>
      
      <div className="relative z-10 p-6 max-w-7xl mx-auto">
        <h1 className="text-3xl md:text-5xl xl:text-6xl font-bold leading-tight mb-4">
          <span className="md:whitespace-nowrap block">Travel • People & Planet • Green Economy</span>
          <span className="block mt-2">is the ZERA way</span>
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8 text-soft-beige">
          ZERA is an environmental and social initiative connecting travelers, nature, and communities through carbon-free tourism experiences that give back to both people and the planet.
        </p>
        <p className="text-lg md:text-xl max-w-3xl mx-auto mb-10 text-soft-beige">
          We plant trees, empower mothers, support children’s education, and nurture youth creativity — creating meaningful connections that help restore balance and dignity where it matters most.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
          <a href="#get-involved" className="bg-muted-green hover:bg-darker-muted-green text-soft-beige font-semibold py-3 px-6 rounded-lg transition-colors duration-300">Join Us</a>
          <a href="#get-involved" className="bg-soft-beige hover:bg-gray-300 text-deep-green font-semibold py-3 px-6 rounded-lg transition-colors duration-300">Be a Sponsor</a>
          <a href="#get-involved" className="bg-soft-beige hover:bg-gray-300 text-deep-green font-semibold py-3 px-6 rounded-lg transition-colors duration-300">Partner With Us</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;