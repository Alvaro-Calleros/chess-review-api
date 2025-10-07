import WebSocket, { WebSocketServer } from 'ws';
import { GameSocketHandler } from './gameSocket.js';

/**
 * WebSocket connection manager
 * TODO: Phase 2+ - Implement WebSocket server and connection management
 */
export class SocketManager {
  private wss: WebSocketServer | null = null;
  private connections: Map<string, GameSocketHandler> = new Map();
  private gameConnections: Map<string, Set<string>> = new Map();
  private pingInterval: NodeJS.Timeout | null = null;

  /**
   * Initialize WebSocket server
   * TODO: Phase 2+ - Implement WebSocket server setup
   */
  initialize(_server: any): void {
    // TODO: Phase 2+ - Create WebSocket server
    // this.wss = new WebSocketServer({ server });

    // Mark these private methods as read (no-op) so TS doesn't warn
    void this._setupEventHandlers;
    void this._startPingInterval;

    throw new Error('WebSocket server not implemented in Phase 1');
  }

  /**
   * Setup WebSocket event handlers
   * TODO: Phase 2+ - Implement connection handling
   */
  private _setupEventHandlers(): void {
    if (!this.wss) return;

    // Underscore unused callback params
    this.wss.on('connection', (_ws: WebSocket, _request) => {
      // TODO: Phase 2+
    });
  }

  /**
   * Start ping interval to keep connections alive
   * TODO: Phase 2+ - Implement connection health checks
   */
  private _startPingInterval(): void {
    this.pingInterval = setInterval(() => {
      for (const [connectionId, handler] of this.connections.entries()) {
        if (handler.isConnectionAlive()) {
          handler.ping();
        } else {
          this.removeConnection(connectionId);
        }
      }
    }, 30000); // Ping every 30 seconds
  }

  /**
   * Remove a connection and clean up game mappings
   */
  removeConnection(connectionId: string): void {
    const handler = this.connections.get(connectionId);
    if (handler) {
      handler.close();
      this.connections.delete(connectionId);

      // Remove from game connection sets
      for (const [gameId, connections] of this.gameConnections.entries()) {
        if (connections.has(connectionId)) {
          connections.delete(connectionId);
          if (connections.size === 0) {
            this.gameConnections.delete(gameId);
          }
          break;
        }
      }
    }
  }

  /**
   * Broadcast message to all connections in a game
   * TODO: Phase 2+ - Implement message broadcasting
   */
  broadcastToGame(gameId: string, _message: any): void {
    const connections = this.gameConnections.get(gameId);
    if (connections) {
      for (const connectionId of connections) {
        const handler = this.connections.get(connectionId);
        if (handler && handler.isConnectionAlive()) {
          // TODO: Send message through handler in Phase 2+
        }
      }
    }
  }

  /**
   * Get connection count for a game
   */
  getGameConnectionCount(gameId: string): number {
    return this.gameConnections.get(gameId)?.size || 0;
  }

  /**
   * Get total connection count
   */
  getTotalConnections(): number {
    return this.connections.size;
  }

  /**
   * Shutdown WebSocket server
   * TODO: Phase 2+ - Implement graceful shutdown
   */
  shutdown(): void {
    if (this.pingInterval) {
      clearInterval(this.pingInterval);
      this.pingInterval = null;
    }

    // Close all connections
    for (const handler of this.connections.values()) {
      handler.close();
    }
    this.connections.clear();
    this.gameConnections.clear();

    if (this.wss) {
      this.wss.close();
      this.wss = null;
    }
  }
}