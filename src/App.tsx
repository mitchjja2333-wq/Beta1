import React, { useEffect } from 'react';
import { useSimulationStore } from './store/simulationStore';
import PageRenderer from './components/PageRenderer';
import './styles/App.css';

function App() {
  const { initializeSimulation } = useSimulationStore();

  useEffect(() => {
    initializeSimulation();
  }, [initializeSimulation]);

  return (
    <div className="app">
      <PageRenderer />
    </div>
  );
}

export default App;
