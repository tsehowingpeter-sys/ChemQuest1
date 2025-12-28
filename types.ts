
export interface Question {
  id: number;
  question: string;
  statements?: string[]; // For questions like "Which of the following statements..."
  options: string[];
  correctIndex: number;
  explanation: string;
  source: string; // e.g., HKCEE 1987
  topic: string;
  hasDiagram?: boolean; // If true, tries to render a specific diagram component
  imagePath?: string; // Optional path if a JPG is provided (e.g., "q4.jpg")
  questionType?: 'assertion-reason' | 'standard'; // 'assertion-reason' triggers specific UI
  isChallenge?: boolean; // For starred hard questions
  hint?: string; // Guidance for the student
}

export interface GameState {
  view: 'splash' | 'menu' | 'topic_selection' | 'playing' | 'result' | 'leaderboard' | 'recap' | 'profile' | 'shop' | 'missions' | 'image_edit' | 'lab';
  mode: 'normal' | 'mistake_review' | 'all' | 'challenge' | 'continue'; 
  currentQuestionIndex: number; 
  score: number;
  streak: number;
  answers: { [questionId: number]: boolean }; 
  selectedOption: number | null;
  isAnswered: boolean;
  activeQuestionIds: number[]; 
  startTime: number; 
  elapsedTime: number; // Total thinking time in seconds
  tags: number[]; // Array of Question IDs that are flagged/tagged
  filterTopics: string[]; // Topics selected for the current session
}

export interface AvatarConfig {
  skinColor: string;
  hatId: string;
  faceId: string;
  shirtId: string;
  accessoryId: string;
}

export interface UserProfile {
  name: string;
  currency: number; // "Atoms"
  totalScore: number;
  avatar: AvatarConfig;
  inventory: string[]; // IDs of owned items
  dailyProgress: {
    date: string;
    questionsAnswered: number;
    login: boolean;
    correctStreak: number;
  };
  missionsCompleted: string[]; // IDs of completed one-time missions
  topicProgress: { [topic: string]: number }; // % completed
}

export interface ShopItem {
  id: string;
  name: string;
  type: 'hat' | 'face' | 'shirt' | 'accessory' | 'skin';
  cost: number;
  svgContent?: string; // Or a render function identifier
  color?: string;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  type: 'daily' | 'achievement';
  reward: number;
  condition: (profile: UserProfile, gameState?: GameState) => boolean;
  target?: number;
}

export interface LeaderboardEntry {
  name: string;
  score: number;
  date: string;
  mode: string;
  avatar: AvatarConfig;
}

export enum AppTheme {
  Blue = 'bg-blue-600',
  Emerald = 'bg-emerald-600',
  Indigo = 'bg-indigo-600'
}
