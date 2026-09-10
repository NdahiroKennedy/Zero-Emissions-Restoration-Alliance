import React from 'react';
import { ViewState } from '../App';

interface FocusAreaCardProps {
  title: string;
  description: string;
  linkText: string;
  onAction: () => void;
}

const FocusAreaCard: React.FC<FocusAreaCardProps> = ({ title, description, linkText, onAction }) => (
  <div className="bg-deep-green p-8 rounded-lg text-center flex flex-col items-center transform hover:-translate-y-2 transition-transform duration-300">
    <h3 className="text-2xl font-bold mb-4">{title}</h3>
    <p className="text-soft-beige/80 mb-4 flex-grow">{description}</p>
    <button 
        onClick={onAction} 
        className="font-semibold text-soft-beige hover:text-white transition-colors duration-300 mt-auto hover:underline"
    >
      {linkText}
    </button>
  </div>
);

interface FocusAreasProps {
    onNavigate: (view: ViewState) => void;
}

const FocusAreas: React.FC<FocusAreasProps> = ({ onNavigate }) => {
  const areas = [
    { 
        title: 'Carbon-Free Tourism & Reforestation', 
        description: 'Linking travel to reforestation, tree planting, and climate action.', 
        linkText: 'Explore more →', 
        action: () => onNavigate('tourism')
    },
    { 
        title: 'Women’s Empowerment', 
        description: 'Supporting mothers through eco-craft projects that bring income and dignity.', 
        linkText: 'Explore more →', 
        action: () => onNavigate('women')
    },
    { 
        title: 'Child Education Support', 
        description: 'Helping children stay in school through community-driven support.', 
        linkText: 'Explore more →', 
        action: () => onNavigate('education')
    },
    { 
        title: 'Youth & Creative Programs', 
        description: 'Guiding youth into environmental and creative careers that shape the future.', 
        linkText: 'Explore more →', 
        action: () => {
             const el = document.querySelector('#focus-areas');
             if(el) el.scrollIntoView({behavior: 'smooth'});
        }
    },
    { 
        title: 'Storytelling for Change', 
        description: 'Sharing real community and nature stories that inspire awareness and hope.', 
        linkText: 'Explore more →', 
        action: () => {
             const el = document.querySelector('#stories'); // In WomenCommunity component
             if(el) el.scrollIntoView({behavior: 'smooth'});
        }
    },
  ];

  return (
    <section id="focus-areas" className="bg-muted-green py-20 px-6 md:px-12">
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">Our Focus Areas</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
          {areas.map(area => (
            <FocusAreaCard 
                key={area.title} 
                title={area.title} 
                description={area.description}
                linkText={area.linkText}
                onAction={area.action}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FocusAreas;