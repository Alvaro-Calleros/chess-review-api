import { StockfishEngine } from './stockfish';
export declare class EngineManager {
    private engines;
    private maxEngines;
    constructor();
    getEngine(_gameId: string, _difficulty: string): Promise<StockfishEngine>;
    releaseEngine(_gameId: string): void;
    getEngineCount(): number;
    getMaxEngines(): number;
    canCreateEngine(): boolean;
    shutdown(): void;
}
//# sourceMappingURL=engineManager.d.ts.map