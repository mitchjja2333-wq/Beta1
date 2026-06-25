import React from 'react';
import { useSimulationStore } from '../../store/simulationStore';
import Button from '../Button';
import '../../styles/pages/WelcomePage.css';

const WelcomePage: React.FC = () => {
  const { goToNextPage } = useSimulationStore();

  return (
    <div className="welcome-page">
      <div className="welcome-content">
        <h1 className="welcome-title">Outcome Simulator</h1>
        <div className="welcome-subtitle">
          <p>You are about to enter a powerful interactive simulation.</p>
        </div>
        <div className="welcome-description">
          <p>There are no right or wrong answers.</p>
          <p>You are the main character in this story.</p>
          <p>Your choices will shape the outcomes you experience.</p>
        </div>
        <Button onClick={goToNextPage} variant="primary">
          BEGIN
        </Button>
      </div>
    </div>
  );
};

export default WelcomePage;
