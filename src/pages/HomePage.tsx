import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import DidYouKnow from '../components/DidYouKnow';
import PurposeProblemSolution from '../components/PurposeProblemSolution';
import TourismModel from '../components/TourismModel';
import ImpactCounter from '../components/ImpactCounter';
import MissionVision from '../components/MissionVision';
import FocusAreas from '../components/FocusAreas';
import WomenCommunity from '../components/WomenCommunity';
import Partnerships from '../components/Partnerships';
import Team from '../components/Team';
import GetInvolved from '../components/GetInvolved';

interface HomePageProps {
  onNavigate?: (view: any) => void;
}

const HomePage: React.FC<HomePageProps> = () => {
  // Ensure we head straight to the top on loading
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="flex flex-col">
      {/* 1. Immersive Hero Landing */}
      <Hero />

      {/* 2. Mission & Vision Values Statement */}
      <MissionVision />

      {/* 3. Practical Blueprint Timeline */}
      <TourismModel />

      {/* 4. Purpose: Problem Comparison */}
      <PurposeProblemSolution />

      {/* 5. Core 2x2 Focus Areas Pillars */}
      <FocusAreas />

      {/* 6. High-Contrast Scoring Milestone counter */}
      <ImpactCounter />

      {/* 7. Focus Area Segment 1: Women-led cooperatives */}
      <WomenCommunity />


      {/* 8. Local Registered Cooperatives listing */}
      <Partnerships />

      {/* 9. Core Coordinators listing */}
      {/* <Team /> */}

      {/* 10. Quick previews for Carbon calculation & Bookings */}
      <GetInvolved />

      {/* 11. Educational Stats & Insights */}
      <DidYouKnow />
    </div>
  );
};

export default HomePage;
