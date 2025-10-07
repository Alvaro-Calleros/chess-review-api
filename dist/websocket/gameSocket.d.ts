import WebSocket from 'ws';
export interface GameSocketMessage {
    type: 'move' | 'game-state' | 'engine-thinking' | 'engine-move' | 'error' | 'ping' | 'pong';
    payload: any;
    gameId?: string;
    timestamp?: string;
}
export declare class GameSocketHandler {
    private ws;
    private gameId;
    private isAlive;
    constructor(ws: WebSocket, gameId: string);
    private setupEventHandlers;
    handleMessage(message: GameSocketMessage): Promise<void>;
    sendEngineMove(move: string, evaluation?: any): void;
    sendThinkingStatus(isThinking: boolean, depth?: number): void;
    sendGameState(gameState: any): void;
    sendError(message: string, code?: string): void;
    private sendMessage;
    isConnectionAlive(): boolean;
    ping(): void;
    close(): void;
}
//# sourceMappingURL=gameSocket.d.ts.map