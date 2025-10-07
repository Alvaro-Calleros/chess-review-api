export interface DifficultyLevel {
  id: string;
  name: string;
  description: string;
  depth: number;
  timeMs: number;
  skillLevel: number;
  elo: number;
}

export const DIFFICULTY_LEVELS: Record<string, DifficultyLevel> = {
  beginner: {
    id: 'beginner',
    name: 'Beginner',
    description: 'Perfect for learning chess basics',
    depth: 1,
    timeMs: 100,
    skillLevel: 0,
    elo: 800
  },
  easy: {
    id: 'easy',
    name: 'Easy',
    description: 'Casual play with some challenge',
    depth: 3,
    timeMs: 500,
    skillLevel: 5,
    elo: 1200
  },
  medium: {
    id: 'medium',
    name: 'Medium',
    description: 'Balanced gameplay',
    depth: 5,
    timeMs: 1000,
    skillLevel: 10,
    elo: 1600
  },
  hard: {
    id: 'hard',
    name: 'Hard',
    description: 'Strong tactical play',
    depth: 8,
    timeMs: 2000,
    skillLevel: 15,
    elo: 2000
  },
  expert: {
    id: 'expert',
    name: 'Expert',
    description: 'Maximum strength',
    depth: 12,
    timeMs: 5000,
    skillLevel: 20,
    elo: 2400
  }
};

// Export as array for API responses
export const getDifficultyLevels = (): DifficultyLevel[] => {
  return Object.values(DIFFICULTY_LEVELS);
};
