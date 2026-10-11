import React from 'react';
import community from '../assets/images/community.jpeg';
const WomenCommunity: React.FC = () => {
  return (
    <section id="women-community" className="bg-soft-beige text-deep-green py-20 px-6 md:px-12">
      <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="text-center lg:text-left">
          <h2 className="text-4xl font-bold mb-8">Women & Community</h2>
          <blockquote className="text-2xl italic font-medium mb-6">
            “Behind every thriving home is a woman with courage and ideas like Rachel’s mom. Especially homes held by single mothers.”
          </blockquote>
          <p className="text-lg leading-relaxed mb-4">
            ZERA helps single mothers rebuild their confidence, create eco-friendly sources of income, and find purpose in nurturing both their families and the environment.
          </p>
          <p className="text-lg leading-relaxed mb-4">
            And mentors in their communities like the heroes they are back at home.
          </p>
           <p id="stories" className="text-lg leading-relaxed">
            Reagan’s upcoming blog shares how these women are saving their communities through love and resilience — and ZERA is here to support their courage every step of the way.
          </p>
        </div>
        <div className="flex justify-center">
          <img 
            src="/assets/images/woman-community.jpg" 
            alt="Woman from the Nyagatovu community" 
            className="rounded-lg shadow-2xl object-cover w-full max-w-md h-auto"
          />
        </div>
      </div>
    </section>
  );
};

export default WomenCommunity;