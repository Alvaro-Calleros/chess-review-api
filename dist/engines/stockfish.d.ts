import { EventEmitter } from 'events';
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
}
export declare class StockfishEngine extends EventEmitter {
    private _options;
    private isInitialized;
    private _enginePath;
    constructor(_options?: EngineOptions);
    initialize(): Promise<void>;
    getBestMove(_fen: string, _options?: EngineOptions): Promise<string>;
    getEvaluation(_fen: string, _depth?: number): Promise<EngineEvaluation>;
    isReady(): boolean;
    destroy(): void;
}
//# sourceMappingURL=stockfish.d.ts.map