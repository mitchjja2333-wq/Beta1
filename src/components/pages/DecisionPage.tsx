import React, { useState } from 'react';
import { useSimulationStore } from '../../store/simulationStore';
import { BehavioralChoice } from '../../types';
import Button from '../Button';
import '../../styles/pages/DecisionPage.css';

const DecisionPage: React.FC = () => {
  const { goToNextPage, currentPage, currentAct, recordChoice } = useSimulationStore();
  const [selectedChoice, setSelectedChoice] = useState<BehavioralChoice | null>(null);

  const getDecisionContent = () => {
    switch (currentPage) {
      case 'page-5-decision-1':
        return {
          question: 'What do you do?',
          choices: [
            { label: 'A' as BehavioralChoice, text: 'Remain silent', description: 'Say nothing and observe' },
            { label: 'B' as BehavioralChoice, text: 'Wait and calmly explain ownership', description: 'Wait for the right moment' },
            { label: 'C' as BehavioralChoice, text: 'Interrupt immediately', description: 'Speak up right now' },
            { label: 'D' as BehavioralChoice, text: 'Ask Tom for permission to clarify', description: 'Politely request to speak' },
          ],
        };
      case 'page-9-decision-2':
        return {
          question: 'What do you do now?',
          choices: [
            { label: 'A' as BehavioralChoice, text: 'Continue quietly on her team', description: 'Accept the situation' },
            { label: 'B' as BehavioralChoice, text: 'Document your contributions', description: 'Keep records of your work' },
            { label: 'C' as BehavioralChoice, text: 'Speak with Tom privately', description: 'Address the situation' },
            { label: 'D' as BehavioralChoice, text: 'Request a transfer to another project', description: 'Move to a new team' },
          ],
        };
      case 'page-13-decision-3':
        return {
          question: 'How do you respond?',
          choices: [
            { label: 'A' as BehavioralChoice, text: 'Congratulate her sincerely', description: 'Show genuine support' },
            { label: 'B' as BehavioralChoice, text: 'Express your feelings privately later', description: 'Talk one-on-one' },
            { label: 'C' as BehavioralChoice, text: 'Resign and find a new role', description: 'Leave the organization' },
            { label: 'D' as BehavioralChoice, text: 'Ask about advancement opportunities for yourself', description: 'Explore your path' },
          ],
        };
      default:
        return {
          question: 'What is your choice?',
          choices: [],
        };
    }
  };

  const content = getDecisionContent();

  const handleChoiceSelect = (choice: BehavioralChoice) => {
    setSelectedChoice(choice);
  };

  const handleContinue = () => {
    if (selectedChoice) {
      recordChoice(currentAct, selectedChoice);
      goToNextPage();
    }
  };

  return (
    <div className="decision-page">
      <h2 className="decision-question">{content.question}</h2>
      
      <div className="choices-container">
        {content.choices.map((choice) => (
          <div
            key={choice.label}
            className={`choice-button ${selectedChoice === choice.label ? 'selected' : ''}`}
            onClick={() => handleChoiceSelect(choice.label)}
          >
            <div className="choice-label">{choice.label}</div>
            <div className="choice-text">{choice.text}</div>
            <div className="choice-description">{choice.description}</div>
          </div>
        ))}
      </div>
      
      <Button
        onClick={handleContinue}
        variant="primary"
        disabled={!selectedChoice}
      >
        CONTINUE
      </Button>
    </div>
  );
};

export default DecisionPage;
