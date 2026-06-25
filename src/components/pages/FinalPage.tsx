import React, { useState } from 'react';
import { useSimulationStore } from '../../store/simulationStore';
import Button from '../Button';
import '../../styles/pages/FinalPage.css';

const FinalPage: React.FC = () => {
  const { recordFinalReflections } = useSimulationStore();
  const [surprised, setSurprised] = useState('');
  const [wouldDodifferently, setWouldDodifferently] = useState('');
  const [playAgain, setPlayAgain] = useState<boolean | null>(null);
  const [recommend, setRecommend] = useState<boolean | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    const finalData = {
      surprised,
      wouldDodifferently,
      playAgain,
      recommend,
      submittedAt: new Date().toISOString(),
    };
    recordFinalReflections(finalData);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="final-page submitted">
        <h2>Thank you for playing</h2>
        <p>Your responses have been recorded.</p>
        <p className="reflection-text">Remember: the outcomes we experience are often shaped by the choices we make and how we respond to unexpected situations.</p>
      </div>
    );
  }

  return (
    <div className="final-page">
      <h2>Reflect on Your Journey</h2>
      
      <div className="reflection-section">
        <label>What surprised you most?</label>
        <textarea
          value={surprised}
          onChange={(e) => setSurprised(e.target.value)}
          placeholder="Share your thoughts..."
          className="reflection-input"
        />
      </div>
      
      <div className="reflection-section">
        <label>What might you do differently next time?</label>
        <textarea
          value={wouldDodifferently}
          onChange={(e) => setWouldDodifferently(e.target.value)}
          placeholder="Share your thoughts..."
          className="reflection-input"
        />
      </div>
      
      <div className="reflection-section">
        <label>Would you play another simulation?</label>
        <div className="button-group">
          <button
            className={`option-button ${playAgain === true ? 'selected' : ''}`}
            onClick={() => setPlayAgain(true)}
          >
            Yes
          </button>
          <button
            className={`option-button ${playAgain === false ? 'selected' : ''}`}
            onClick={() => setPlayAgain(false)}
          >
            No
          </button>
        </div>
      </div>
      
      <div className="reflection-section">
        <label>Would you recommend this to someone else?</label>
        <div className="button-group">
          <button
            className={`option-button ${recommend === true ? 'selected' : ''}`}
            onClick={() => setRecommend(true)}
          >
            Yes
          </button>
          <button
            className={`option-button ${recommend === false ? 'selected' : ''}`}
            onClick={() => setRecommend(false)}
          >
            No
          </button>
        </div>
      </div>
      
      <Button onClick={handleSubmit} variant="primary">
        SUBMIT
      </Button>
    </div>
  );
};

export default FinalPage;
