import { EventEmitter } from 'events';
export class StockfishEngine extends EventEmitter {
    constructor(_options = {}) {
        super();
        this._options = _options;
        this.isInitialized = false;
        this._enginePath = process.env.STOCKFISH_PATH || '/usr/local/bin/stockfish';
        void this._enginePath;
        void this._options;
    }
    async initialize() {
        throw new Error('Stockfish engine initialization not implemented in Phase 1');
    }
    async getBestMove(_fen, _options) {
        throw new Error('Best move calculation not implemented in Phase 1');
    }
    async getEvaluation(_fen, _depth) {
        throw new Error('Position evaluation not implemented in Phase 1');
    }
    isReady() {
        return this.isInitialized;
    }
    destroy() {
        this.isInitialized = false;
        this.emit('destroyed');
    }
}
//# sourceMappingURL=stockfish.js.map