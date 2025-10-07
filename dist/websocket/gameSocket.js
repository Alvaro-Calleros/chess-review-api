import WebSocket from 'ws';
export class GameSocketHandler {
    constructor(ws, gameId) {
        this.isAlive = true;
        this.ws = ws;
        this.gameId = gameId;
        this.setupEventHandlers();
    }
    setupEventHandlers() {
        this.ws.on('message', (data) => {
            try {
                const message = JSON.parse(data.toString());
                this.handleMessage(message);
            }
            catch (error) {
                this.sendError('Invalid message format');
            }
        });
        this.ws.on('pong', () => {
            this.isAlive = true;
        });
        this.ws.on('close', () => {
        });
    }
    async handleMessage(message) {
        switch (message.type) {
            case 'move':
                break;
            case 'ping':
                this.sendMessage({ type: 'pong', payload: {} });
                break;
            default:
                this.sendError(`Unknown message type: ${message.type}`);
        }
    }
    sendEngineMove(move, evaluation) {
        this.sendMessage({
            type: 'engine-move',
            payload: { move, evaluation },
            gameId: this.gameId
        });
    }
    sendThinkingStatus(isThinking, depth) {
        this.sendMessage({
            type: 'engine-thinking',
            payload: { isThinking, depth },
            gameId: this.gameId
        });
    }
    sendGameState(gameState) {
        this.sendMessage({
            type: 'game-state',
            payload: gameState,
            gameId: this.gameId
        });
    }
    sendError(message, code) {
        this.sendMessage({
            type: 'error',
            payload: { message, code },
            gameId: this.gameId
        });
    }
    sendMessage(message) {
        if (this.ws.readyState === WebSocket.OPEN) {
            message.timestamp = new Date().toISOString();
            this.ws.send(JSON.stringify(message));
        }
    }
    isConnectionAlive() {
        return this.isAlive && this.ws.readyState === WebSocket.OPEN;
    }
    ping() {
        if (this.ws.readyState === WebSocket.OPEN) {
            this.isAlive = false;
            this.ws.ping();
        }
    }
    close() {
        this.ws.close();
    }
}
//# sourceMappingURL=gameSocket.js.map