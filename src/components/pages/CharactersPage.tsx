import React from 'react';
import { useSimulationStore } from '../../store/simulationStore';
import Button from '../Button';
import '../../styles/pages/CharactersPage.css';

const CharactersPage: React.FC = () => {
  const { goToNextPage } = useSimulationStore();

  return (
    <div className="characters-page">
      <h2 className="characters-title">Meet the Characters</h2>
      
      <div className="characters-grid">
        <div className="character-card john">
          <div className="character-illustration">J</div>
          <h3 className="character-name">JOHN</h3>
          <p className="character-role">Main Character</p>
        </div>
        
        <div className="character-card mary">
          <div className="character-illustration">M</div>
          <h3 className="character-name">MARY</h3>
          <p className="character-role">Colleague</p>
        </div>
        
        <div className="character-card tom">
          <div className="character-illustration">T</div>
          <h3 className="character-name">TOM</h3>
          <p className="character-role">Manager</p>
        </div>
      </div>
      
      <Button onClick={goToNextPage} variant="primary">
        CONTINUE
      </Button>
    </div>
  );
};

export default CharactersPage;
