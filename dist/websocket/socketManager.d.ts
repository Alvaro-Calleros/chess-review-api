export declare class SocketManager {
    private wss;
    private connections;
    private gameConnections;
    private pingInterval;
    initialize(_server: any): void;
    private _setupEventHandlers;
    private _startPingInterval;
    removeConnection(connectionId: string): void;
    broadcastToGame(gameId: string, _message: any): void;
    getGameConnectionCount(gameId: string): number;
    getTotalConnections(): number;
    shutdown(): void;
}
//# sourceMappingURL=socketManager.d.ts.map