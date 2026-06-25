// Character types
export type Character = 'john' | 'mary' | 'tom';

// Behavioral choice types
export type BehavioralChoice = 'A' | 'B' | 'C' | 'D';

// Story act (timeline phase)
export type StoryAct = 'act1' | 'act2' | 'act3';

// Page content structure
export interface PageContent {
  id: string;
  act: StoryAct;
  type: 'intro' | 'comic' | 'decision' | 'perspective' | 'final';
  title?: string;
  narration?: string;
  illustration?: string; // Path to illustration asset
  perspective?: Character; // Current perspective for this page
}

// Decision page structure
export interface DecisionPage extends PageContent {
  type: 'decision';
  question: string;
  choices: {
    label: BehavioralChoice;
    text: string;
    description: string;
  }[];
}

// Perspective page structure
export interface PerspectivePage extends PageContent {
  type: 'perspective';
  perspective: Character;
  question: string;
  multiSelectOptions?: string[];
  allowFreeText: boolean;
}

// Participant session data
export interface ParticipantSession {
  id: string;
  createdAt: Date;
  currentPageId: string;
  currentAct: StoryAct;
  perspectives: {
    john: Character[];
    mary: Character[];
    tom: Character[];
  };
  choices: {
    act1_decision: BehavioralChoice | null;
    act2_decision: BehavioralChoice | null;
    act3_decision: BehavioralChoice | null;
  };
  reflections: {
    act1_john?: string;
    act1_mary?: string;
    act1_tom?: string;
    act2_john?: string;
    act2_mary?: string;
    act2_tom?: string;
    act3_john?: string;
    act3_mary?: string;
    act3_tom?: string;
  };
  final_reflections?: {
    surprised: string;
    wouldDodifferently: string;
    playAgain: boolean;
    recommend: boolean;
  };
}
