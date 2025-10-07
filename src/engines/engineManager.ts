import { StockfishEngine } from './stockfish';

/**
 * Engine Manager for handling multiple Stockfish instances
 *
 * Phase 1: Skeleton only. Do NOT spawn engines.
 * Phase 2 (per [project-rules.md](cci:7://file:///c:/Users/alvar/Desktop/6%20months%20prep/chess-review-api/project-rules.md:0:0-0:0)):
 * - Pool engines keyed by `gameId`
 * - Enforce MAX_ENGINES from env
 * - Configure engine using difficulty presets (depth, timeMs, skillLevel)
 * - Initialize lazily and reuse across requests
 * - Implement graceful shutdown and release
 */
export class EngineManager {
  private engines: Map<string, StockfishEngine> = new Map();
  private maxEngines: number;

  constructor() {
    this.maxEngines = parseInt(process.env.MAX_ENGINES || '5', 10);
  }

  /**
   * Get or create an engine for a specific game
   * Phase 1: Stub only; do NOT spawn engines.
   * Phase 2: Implement pooling with difficulty configuration.
   */
  async getEngine(_gameId: string, _difficulty: string): Promise<StockfishEngine> {
    throw new Error('Engine management not implemented in Phase 1');
  }

  /**
   * Release an engine back to the pool
   * Phase 1: Stub only
   * Phase 2: Stop engine, free resources, delete from map.
   */
  releaseEngine(_gameId: string): void {
    throw new Error('Engine release not implemented in Phase 1');
  }

  /**
   * Get current engine count
   */
  getEngineCount(): number {
    return this.engines.size;
  }

  /**
   * Get maximum allowed engines
   */
  getMaxEngines(): number {
    return this.maxEngines;
  }

  /**
   * Check if we can create more engines
   */
  canCreateEngine(): boolean {
    return this.engines.size < this.maxEngines;
  }

  /**
   * Shutdown all engines
   * Phase 2: Iterate engines, call destroy(), and clear map.
   */
  shutdown(): void {
    // Phase 1: No-op
    this.engines.clear();
  }
}