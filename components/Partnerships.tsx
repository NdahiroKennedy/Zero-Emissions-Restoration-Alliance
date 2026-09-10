import React from 'react';

const Partnerships: React.FC = () => {
  // Placeholder logos
  const partners = [
    { name: 'Mpoza Hopes Community', logoUrl: '/assets/images/partners/impoza-hopes.png' },
  ];

  return (
    <section id="partnerships" className="bg-deep-green py-20 px-6 md:px-12">
      <div className="container mx-auto text-center max-w-4xl">
        <h2 className="text-4xl font-bold mb-8">Partnerships</h2>
        <p className="text-lg mb-12 max-w-2xl mx-auto">
          We work with tourism companies, eco-focused organizations, and individuals who share our vision. Each partnership connects travelers directly to impact — blending environmental restoration with community upliftment.
        </p>
        <div className="flex justify-center items-center gap-8 md:gap-16 flex-wrap">
          {partners.map(partner => (
            <div key={partner.name}>
              <img src={partner.logoUrl} alt={`${partner.name} logo`} className="h-16 md:h-20 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300"/>
              <p className="text-soft-beige/60 text-sm mt-2">{partner.name}</p>
            </div>
          ))}
          <div className="border border-dashed border-soft-beige/50 rounded-lg p-6">
            <p className="text-soft-beige/70">Your Logo Here</p>
          </div>
        </div>
        <p className="mt-16 text-2xl italic">
          Protecting nature and human dignity in all we do.
        </p>
      </div>
    </section>
  );
};

export default Partnerships;