import React from 'react';

interface TeamMemberProps {
  name: string;
  role: string;
  imageUrl: string;
}

const TeamMemberCard: React.FC<TeamMemberProps> = ({ name, role, imageUrl }) => (
  <div className="text-center">
    <img src={imageUrl} alt={name} className="w-32 h-32 md:w-40 md:h-40 mx-auto rounded-full object-cover mb-4 border-4 border-soft-beige/20"/>
    <h4 className="text-lg font-bold">{name}</h4>
    <p className="text-soft-beige/70">{role}</p>
  </div>
);

const Team: React.FC = () => {
  const teamMembers = [
    { name: 'Rachel Keza', role: 'Founder & Vision Lead', imageUrl: '/assets/images/team/rachel-keza.jpg' },
    { name: 'Kennedy Rogers Ndahiro', role: 'Project Manager & Marketing', imageUrl: '/assets/images/team/kennedy-roger-ndahiro.jpg' },
    { name: 'Steven Shema', role: 'Eco-Tourism Coordinator', imageUrl: '/assets/images/team/steven-shema.jpg' },
    { name: 'Reagan Shema', role: 'Communication & Creative Program', imageUrl: '/assets/images/team/reagan-shema.jpg' },
    { name: 'Didier Bizimungu', role: 'Environment & Media Development', imageUrl: '/assets/images/team/didier-bizimungu.jpg' },
    { name: 'Joselyne Musengimana', role: 'Community & Women’s Program', imageUrl: '/assets/images/team/joselyne-musengimana.jpg' },
    { name: 'Betty Mukashema', role: 'Finance & Administration', imageUrl: '/assets/images/team/betty-mukashema.jpg' },
    { name: 'Mama Teta', role: 'Community Representative', imageUrl: '/assets/images/team/mama-teta.jpg' },
  ];
  return (
    <section id="team" className="bg-muted-green py-20 px-6 md:px-12">
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">Our Team (2025)</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
          {teamMembers.map(member => (
            <TeamMemberCard key={member.name} {...member} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;