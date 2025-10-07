import WebSocket from 'ws';

export interface GameSocketMessage {
  type: 'move' | 'game-state' | 'engine-thinking' | 'engine-move' | 'error' | 'ping' | 'pong';
  payload: any;
  gameId?: string;
  timestamp?: string;
}

/**
 * WebSocket handler for real-time game communication
 * TODO: Phase 2+ - Implement WebSocket game handling
 */
export class GameSocketHandler {
  private ws: WebSocket;
  private gameId: string;
  private isAlive = true;

  constructor(ws: WebSocket, gameId: string) {
    this.ws = ws;
    this.gameId = gameId;
    this.setupEventHandlers();
  }

  /**
   * Setup WebSocket event handlers
   * TODO: Phase 2+ - Implement event handling
   */
  private setupEventHandlers(): void {
    this.ws.on('message', (data) => {
      try {
        const message: GameSocketMessage = JSON.parse(data.toString());
        this.handleMessage(message);
      } catch (error) {
        this.sendError('Invalid message format');
      }
    });

    this.ws.on('pong', () => {
      this.isAlive = true;
    });

    this.ws.on('close', () => {
      // TODO: Phase 2+ - Cleanup game resources
    });
  }

  /**
   * Handle incoming WebSocket messages
   * TODO: Phase 2+ - Implement message handling
   */
  async handleMessage(message: GameSocketMessage): Promise<void> {
    // TODO: Phase 2+ - Process different message types
    switch (message.type) {
      case 'move':
        // TODO: Process player move
        break;
      case 'ping':
        this.sendMessage({ type: 'pong', payload: {} });
        break;
      default:
        this.sendError(`Unknown message type: ${message.type}`);
    }
  }

  /**
   * Send computer move to client
   * TODO: Phase 2+ - Implement move sending
   */
  sendEngineMove(move: string, evaluation?: any): void {
    this.sendMessage({
      type: 'engine-move',
      payload: { move, evaluation },
      gameId: this.gameId
    });
  }

  /**
   * Send engine thinking status
   * TODO: Phase 2+ - Implement thinking status
   */
  sendThinkingStatus(isThinking: boolean, depth?: number): void {
    this.sendMessage({
      type: 'engine-thinking',
      payload: { isThinking, depth },
      gameId: this.gameId
    });
  }

  /**
   * Send game state update
   * TODO: Phase 2+ - Implement game state updates
   */
  sendGameState(gameState: any): void {
    this.sendMessage({
      type: 'game-state',
      payload: gameState,
      gameId: this.gameId
    });
  }

  /**
   * Send error message
   */
  sendError(message: string, code?: string): void {
    this.sendMessage({
      type: 'error',
      payload: { message, code },
      gameId: this.gameId
    });
  }

  /**
   * Send message to client
   */
  private sendMessage(message: GameSocketMessage): void {
    if (this.ws.readyState === WebSocket.OPEN) {
      message.timestamp = new Date().toISOString();
      this.ws.send(JSON.stringify(message));
    }
  }

  /**
   * Check if connection is alive
   */
  isConnectionAlive(): boolean {
    return this.isAlive && this.ws.readyState === WebSocket.OPEN;
  }

  /**
   * Ping client to check connection
   */
  ping(): void {
    if (this.ws.readyState === WebSocket.OPEN) {
      this.isAlive = false;
      this.ws.ping();
    }
  }

  /**
   * Close connection
   */
  close(): void {
    this.ws.close();
  }
}
