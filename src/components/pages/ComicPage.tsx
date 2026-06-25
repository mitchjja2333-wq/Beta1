import React from 'react';
import { useSimulationStore } from '../../store/simulationStore';
import Button from '../Button';
import '../../styles/pages/ComicPage.css';

const ComicPage: React.FC = () => {
  const { goToNextPage, currentPage } = useSimulationStore();

  const getPageContent = () => {
    switch (currentPage) {
      case 'page-3-walk-to-meeting':
        return {
          title: 'Walk to the Meeting',
          narration: '"This could finally be my opportunity. This project could change how people see me."',
          illustration: 'john-walk',
        };
      case 'page-4-meeting-begins':
        return {
          title: 'Meeting Begins',
          narration: 'Tom unexpectedly asks Mary to present.',
          illustration: 'meeting-begins',
        };
      case 'page-8-three-weeks':
        return {
          title: 'Three Weeks Later',
          narration: 'Project Horizon has been approved. Mary has been appointed project leader.',
          illustration: 'three-weeks-later',
        };
      case 'page-12-six-months':
        return {
          title: 'Six Months Later',
          narration: 'Tom announces Mary has been promoted.',
          illustration: 'six-months-later',
        };
      default:
        return {
          title: 'Outcome Simulator',
          narration: 'Loading...',
          illustration: 'default',
        };
    }
  };

  const content = getPageContent();

  return (
    <div className="comic-page">
      <div className="comic-illustration">
        {/* Placeholder for actual illustration */}
        <div className="illustration-placeholder">{content.illustration}</div>
      </div>
      
      <div className="comic-content">
        <h2 className="comic-title">{content.title}</h2>
        <p className="comic-narration">{content.narration}</p>
      </div>
      
      <Button onClick={goToNextPage} variant="primary">
        NEXT
      </Button>
    </div>
  );
};

export default ComicPage;
