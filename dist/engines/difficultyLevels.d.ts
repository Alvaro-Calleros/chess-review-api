export interface DifficultyLevel {
    id: string;
    name: string;
    description: string;
    depth: number;
    timeMs: number;
    skillLevel: number;
    elo: number;
}
export declare const DIFFICULTY_LEVELS: Record<string, DifficultyLevel>;
export declare const getDifficultyLevels: () => DifficultyLevel[];
//# sourceMappingURL=difficultyLevels.d.ts.map