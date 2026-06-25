import { create } from 'zustand';
import { ParticipantSession, BehavioralChoice, StoryAct, Character } from '../types';

interface SimulationState {
  session: ParticipantSession | null;
  currentPage: string;
  currentAct: StoryAct;
  currentPerspective: Character;
  
  initializeSimulation: () => void;
  goToNextPage: () => void;
  goToPreviousPage: () => void;
  recordChoice: (act: StoryAct, choice: BehavioralChoice) => void;
  recordReflection: (key: string, value: string) => void;
  recordFinalReflections: (data: any) => void;
  setPerspective: (character: Character) => void;
}

export const useSimulationStore = create<SimulationState>((set) => ({
  session: null,
  currentPage: 'page-1-welcome',
  currentAct: 'act1',
  currentPerspective: 'john',

  initializeSimulation: () => {
    const newSession: ParticipantSession = {
      id: `session-${Date.now()}`,
      createdAt: new Date(),
      currentPageId: 'page-1-welcome',
      currentAct: 'act1',
      perspectives: {
        john: [],
        mary: [],
        tom: [],
      },
      choices: {
        act1_decision: null,
        act2_decision: null,
        act3_decision: null,
      },
      reflections: {},
    };
    set({ session: newSession, currentPage: 'page-1-welcome', currentAct: 'act1', currentPerspective: 'john' });
  },

  goToNextPage: () => {
    set((state) => {
      const pageSequence = [
        'page-1-welcome',
        'page-2-characters',
        'page-3-walk-to-meeting',
        'page-4-meeting-begins',
        'page-5-decision-1',
        'page-6-perspective-mary-1',
        'page-7-perspective-tom-1',
        'page-8-three-weeks',
        'page-9-decision-2',
        'page-10-perspective-mary-2',
        'page-11-perspective-tom-2',
        'page-12-six-months',
        'page-13-decision-3',
        'page-14-perspective-mary-3',
        'page-15-perspective-tom-3',
        'page-16-final',
      ];
      
      const currentIndex = pageSequence.indexOf(state.currentPage);
      const nextIndex = Math.min(currentIndex + 1, pageSequence.length - 1);
      const nextPage = pageSequence[nextIndex];
      
      // Determine act and perspective based on page
      let act = state.currentAct;
      let perspective = state.currentPerspective;
      
      if (nextPage.includes('page-8') || nextPage.includes('page-9') || nextPage.includes('page-10') || nextPage.includes('page-11')) {
        act = 'act2';
      } else if (nextPage.includes('page-12') || nextPage.includes('page-13') || nextPage.includes('page-14') || nextPage.includes('page-15')) {
        act = 'act3';
      }
      
      if (nextPage.includes('mary')) perspective = 'mary';
      else if (nextPage.includes('tom')) perspective = 'tom';
      else perspective = 'john';
      
      return {
        currentPage: nextPage,
        currentAct: act,
        currentPerspective: perspective,
      };
    });
  },

  goToPreviousPage: () => {
    set((state) => {
      const pageSequence = [
        'page-1-welcome',
        'page-2-characters',
        'page-3-walk-to-meeting',
        'page-4-meeting-begins',
        'page-5-decision-1',
        'page-6-perspective-mary-1',
        'page-7-perspective-tom-1',
        'page-8-three-weeks',
        'page-9-decision-2',
        'page-10-perspective-mary-2',
        'page-11-perspective-tom-2',
        'page-12-six-months',
        'page-13-decision-3',
        'page-14-perspective-mary-3',
        'page-15-perspective-tom-3',
        'page-16-final',
      ];
      
      const currentIndex = pageSequence.indexOf(state.currentPage);
      const prevIndex = Math.max(currentIndex - 1, 0);
      const prevPage = pageSequence[prevIndex];
      
      return { currentPage: prevPage };
    });
  },

  recordChoice: (act: StoryAct, choice: BehavioralChoice) => {
    set((state) => {
      if (!state.session) return state;
      return {
        session: {
          ...state.session,
          choices: {
            ...state.session.choices,
            [`${act}_decision`]: choice,
          },
        },
      };
    });
  },

  recordReflection: (key: string, value: string) => {
    set((state) => {
      if (!state.session) return state;
      return {
        session: {
          ...state.session,
          reflections: {
            ...state.session.reflections,
            [key]: value,
          },
        },
      };
    });
  },

  recordFinalReflections: (data: any) => {
    set((state) => {
      if (!state.session) return state;
      return {
        session: {
          ...state.session,
          final_reflections: data,
        },
      };
    });
  },

  setPerspective: (character: Character) => {
    set({ currentPerspective: character });
  },
}));
