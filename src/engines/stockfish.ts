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

/**
 * Stockfish UCI Engine Wrapper
 * TODO: Phase 2+ - Implement UCI protocol communication
 */
export class StockfishEngine extends EventEmitter {
  private isInitialized = false;
  private _enginePath: string;

  constructor(private _options: EngineOptions = {}) {
    super();
    this._enginePath = process.env.STOCKFISH_PATH || '/usr/local/bin/stockfish';
  
    // Prevent strict TS unused warnings
    void this._enginePath;
    void this._options;
  }
  /**
   * Initialize the Stockfish engine
   * TODO: Phase 2+ - Implement UCI initialization
   */
  async initialize(): Promise<void> {
    throw new Error('Stockfish engine initialization not implemented in Phase 1');
  }

  /**
   * Get the best move for a given position
   * TODO: Phase 2+ - Implement move calculation using UCI
   */
  async getBestMove(_fen: string, _options?: EngineOptions): Promise<string> {
    throw new Error('Best move calculation not implemented in Phase 1');
  }

  /**
   * Get position evaluation
   * TODO: Phase 2+ - Implement position evaluation
   */
  async getEvaluation(_fen: string, _depth?: number): Promise<EngineEvaluation> {
    throw new Error('Position evaluation not implemented in Phase 1');
  }

  /**
   * Check if engine is ready
   */
  isReady(): boolean {
    return this.isInitialized;
  }

  /**
   * Cleanup and destroy the engine process
   * TODO: Phase 2+ - Implement proper cleanup
   */
  destroy(): void {
    // TODO: Phase 2+ - Kill engine process and cleanup resources
    this.isInitialized = false;
    this.emit('destroyed');
  }
}