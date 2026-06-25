import React, { useState } from 'react';
import { useSimulationStore } from '../../store/simulationStore';
import Button from '../Button';
import '../../styles/pages/PerspectivePage.css';

const PerspectivePage: React.FC = () => {
  const { goToNextPage, currentPage, recordReflection } = useSimulationStore();
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [freeText, setFreeText] = useState('');

  const getPerspectiveContent = () => {
    const character = currentPage.includes('mary') ? 'Mary' : 'Tom';
    return {
      character,
      banner: `YOU ARE NOW ${character.toUpperCase()}`,
      question: `Looking at John's reaction, what impression are you forming?`,
      options: [
        'Frustrated',
        'Ambitious',
        'Dishonest',
        'Calm',
        'Bitter',
        'Professional',
      ],
    };
  };

  const content = getPerspectiveContent();

  const handleOptionToggle = (option: string) => {
    setSelectedOptions((prev) =>
      prev.includes(option)
        ? prev.filter((o) => o !== option)
        : [...prev, option]
    );
  };

  const handleContinue = () => {
    // Extract act from page ID
    const actMatch = currentPage.match(/_(\d)/);
    const actNum = actMatch ? actMatch[1] : '1';
    const character = content.character.toLowerCase();
    const reflectionKey = `act${actNum}_${character}`;
    
    const reflection = {
      impressions: selectedOptions,
      freeText: freeText,
    };
    
    recordReflection(reflectionKey, JSON.stringify(reflection));
    goToNextPage();
  };

  return (
    <div className="perspective-page">
      <div className="perspective-banner">{content.banner}</div>
      
      <h2 className="perspective-question">{content.question}</h2>
      
      <div className="impressions-grid">
        {content.options.map((option) => (
          <label key={option} className="impression-checkbox">
            <input
              type="checkbox"
              checked={selectedOptions.includes(option)}
              onChange={() => handleOptionToggle(option)}
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
      
      <div className="freetext-container">
        <label>Anything else you'd like to add?</label>
        <textarea
          value={freeText}
          onChange={(e) => setFreeText(e.target.value)}
          placeholder="Share your thoughts..."
          className="freetext-input"
        />
      </div>
      
      <Button onClick={handleContinue} variant="primary">
        CONTINUE
      </Button>
    </div>
  );
};

export default PerspectivePage;
