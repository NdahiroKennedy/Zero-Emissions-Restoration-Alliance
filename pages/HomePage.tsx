import React from 'react';
import Hero from '../components/Hero';
import MissionVision from '../components/MissionVision';
import Partnerships from '../components/Partnerships';
import GetInvolved from '../components/GetInvolved';
import DidYouKnow from '../components/DidYouKnow';
import ImpactCounter from '../components/ImpactCounter';
import PurposeProblemSolution from '../components/PurposeProblemSolution';
import { ViewState } from '../App';

interface HomePageProps {
    onNavigate: (view: ViewState) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <>
      <Hero />
      <ImpactCounter />
      <MissionVision />
      <PurposeProblemSolution onNavigate={onNavigate} />
      <Partnerships />
      <GetInvolved />
      <DidYouKnow />
    </>
  );
};

export default HomePage;