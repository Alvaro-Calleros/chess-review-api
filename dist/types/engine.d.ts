export interface EngineOptions {
    depth?: number;
    timeMs?: number;
    skillLevel?: number;
    threads?: number;
    hashSize?: number;
}
export interface EngineEvaluation {
    score: number;
    depth: number;
    bestMove?: string;
    pv?: string[];
    nodes?: number;
    nps?: number;
    time?: number;
}
export interface EngineMove {
    move: string;
    evaluation?: EngineEvaluation;
    thinkingTime: number;
}
export interface DifficultyLevel {
    id: string;
    name: string;
    description: string;
    depth: number;
    timeMs: number;
    skillLevel: number;
    elo: number;
}
export interface EngineStatus {
    isRunning: boolean;
    isThinking: boolean;
    currentPosition?: string;
    engineCount: number;
    maxEngines: number;
}
export interface AnalysisRequest {
    fen: string;
    depth?: number;
    timeMs?: number;
}
export interface AnalysisResponse {
    success: boolean;
    data?: EngineEvaluation;
    error?: {
        message: string;
        code: string;
    };
}
export interface HintRequest {
    fen: string;
    difficulty?: string;
}
export interface HintResponse {
    success: boolean;
    data?: {
        bestMove: string;
        evaluation?: EngineEvaluation;
    };
    error?: {
        message: string;
        code: string;
    };
}
//# sourceMappingURL=engine.d.ts.map