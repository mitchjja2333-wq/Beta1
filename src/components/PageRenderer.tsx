import React from 'react';
import { useSimulationStore } from '../store/simulationStore';
import WelcomePage from './pages/WelcomePage';
import CharactersPage from './pages/CharactersPage';
import ComicPage from './pages/ComicPage';
import DecisionPage from './pages/DecisionPage';
import PerspectivePage from './pages/PerspectivePage';
import FinalPage from './pages/FinalPage';

const PageRenderer: React.FC = () => {
  const { currentPage } = useSimulationStore();

  const renderPage = () => {
    switch (currentPage) {
      case 'page-1-welcome':
        return <WelcomePage />;
      case 'page-2-characters':
        return <CharactersPage />;
      case 'page-3-walk-to-meeting':
      case 'page-4-meeting-begins':
      case 'page-8-three-weeks':
      case 'page-12-six-months':
        return <ComicPage />;
      case 'page-5-decision-1':
      case 'page-9-decision-2':
      case 'page-13-decision-3':
        return <DecisionPage />;
      case 'page-6-perspective-mary-1':
      case 'page-7-perspective-tom-1':
      case 'page-10-perspective-mary-2':
      case 'page-11-perspective-tom-2':
      case 'page-14-perspective-mary-3':
      case 'page-15-perspective-tom-3':
        return <PerspectivePage />;
      case 'page-16-final':
        return <FinalPage />;
      default:
        return <WelcomePage />;
    }
  };

  return (
    <div className="page-renderer">
      {renderPage()}
    </div>
  );
};

export default PageRenderer;
