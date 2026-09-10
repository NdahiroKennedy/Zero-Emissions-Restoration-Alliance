import React from 'react';

interface PlaceholderPageProps {
  title: string;
}

const PlaceholderPage: React.FC<PlaceholderPageProps> = ({ title }) => {
  return (
    <div className="container mx-auto py-20 px-6 text-center flex items-center justify-center" style={{ minHeight: '50vh' }}>
      <div>
        <h1 className="text-5xl font-bold mb-4">{title}</h1>
        <p className="text-xl text-soft-beige/80">
          Content for this page is coming soon. Please check back later.
        </p>
      </div>
    </div>
  );
};

export default PlaceholderPage;
