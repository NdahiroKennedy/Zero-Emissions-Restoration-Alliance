import React from 'react';

interface InvolvementCardProps {
  title: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  external?: boolean;
  note?: string;
}

const InvolvementCard: React.FC<InvolvementCardProps> = ({ title, description, buttonText, buttonLink, external, note }) => (
  <div className="bg-muted-green p-8 rounded-lg text-center flex flex-col items-center transform hover:-translate-y-2 transition-transform duration-300 h-full">
    <h3 className="text-2xl font-bold mb-4">{title}</h3>
    <p className="text-soft-beige/80 mb-6 flex-grow">{description}</p>
    <a 
      href={buttonLink}
      target={external ? '_blank' : '_self'}
      rel={external ? 'noopener noreferrer' : ''}
      className="bg-soft-beige hover:bg-gray-300 text-deep-green font-semibold py-3 px-8 rounded-lg transition-colors duration-300 mt-auto"
    >
      {buttonText}
    </a>
    {note && <p className="mt-4 text-sm text-soft-beige/80">{note}</p>}
  </div>
);

const GetInvolved: React.FC = () => {
  const involvementOptions = [
    {
      title: "Join Our Eco-Community",
      description: "Become part of our growing network of travelers, environmentalists, and community supporters dedicated to making a difference.",
      buttonText: "Sign Up for Updates",
      buttonLink: "mailto:zeroemissionsrest@gmail.com?subject=I'd like to join the ZERA community!",
      external: false,
    },
    {
      title: "Sponsor a Child’s Future",
      description: "Support a child’s education through our partner, Mpoza Hopes Community. Your contribution provides school supplies, fees, and a path to a brighter future.",
      buttonText: "Sponsor Now",
      buttonLink: "mailto:zeroemissionsrest@gmail.com?subject=I'd like to sponsor a child!",
      external: false,
    },
    {
      title: "Partner With Us",
      description: "Collaborate with ZERA to create sustainable travel experiences and support our community projects. We welcome partnerships with companies and organizations.",
      buttonText: "Learn More",
      buttonLink: "#partnerships",
      external: false,
    },
  ];

  return (
    <section id="get-involved" className="bg-muted-green py-20 px-6 md:px-12">
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-soft-beige">Get Involved</h2>
        <p className="text-lg text-center text-soft-beige/80 max-w-3xl mx-auto mb-12">
          Your support is vital for creating lasting change. Here are a few ways you can contribute to our mission and help us grow.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {involvementOptions.map(option => (
            <InvolvementCard key={option.title} {...option} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default GetInvolved;