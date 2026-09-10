import React from 'react';

interface ModelStepProps {
  number: number;
  title: string;
  description: string;
}

const ModelStep: React.FC<ModelStepProps> = ({ number, title, description }) => (
  <div className="flex items-start space-x-6">
    <div className="flex-shrink-0 w-12 h-12 bg-muted-green rounded-full flex items-center justify-center text-2xl font-bold">
      {number}
    </div>
    <div>
      <h3 className="text-2xl font-bold mb-2">{title}</h3>
      <p className="text-soft-beige/80 leading-relaxed">{description}</p>
    </div>
  </div>
);

const TourismModel: React.FC = () => {
  return (
    <section id="tourism-model" className="bg-deep-green py-20 px-6 md:px-12">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-4xl font-bold text-center mb-16">Our Carbon-Free Tourism Model</h2>
        <div className="space-y-12">
          <ModelStep 
            number={1}
            title="Tree Planting & Restoration"
            description="Every visitor plants a tree that offsets their journey and supports a local family. Each tree becomes part of a growing story shared through ZERA updates."
          />
          <ModelStep 
            number={2}
            title="Community Connection & Learning"
            description="Travelers engage with women’s groups, youth, and children through small activities — crafting, learning, or sharing meals that strengthen understanding and livelihoods."
          />
          <ModelStep 
            number={3}
            title="Reflection & Storytelling"
            description="Each trip ends with reflection. Visitors are encouraged to share stories and photos that become part of ZERA’s growing archive of Giving Back Journeys."
          />
        </div>
      </div>
    </section>
  );
};

export default TourismModel;