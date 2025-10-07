export type GameMode = 'human-vs-human' | 'human-vs-computer';
export type PlayerColor = 'white' | 'black' | 'random';
export type GameStatus = 'waiting' | 'active' | 'completed' | 'abandoned';
export type GameResult = 'white-wins' | 'black-wins' | 'draw' | 'ongoing';
export interface TimeControl {
    minutes: number;
    increment: number;
}
export interface Player {
    id: string;
    color: 'white' | 'black';
    isHuman: boolean;
    difficulty?: string;
    timeRemaining?: number;
}
export interface GameMove {
    from: string;
    to: string;
    promotion?: string;
    san?: string;
    timestamp: Date;
    timeSpent?: number;
}
export interface GameState {
    gameId: string;
    mode: GameMode;
    status: GameStatus;
    result: GameResult;
    players: Player[];
    currentTurn: 'white' | 'black';
    fen: string;
    moves: GameMove[];
    timeControl?: TimeControl;
    createdAt: Date;
    updatedAt: Date;
}
export interface CreateGameRequest {
    mode: GameMode;
    difficulty?: string;
    timeControl?: TimeControl;
    playerColor?: PlayerColor;
}
export interface MakeMoveRequest {
    gameId: string;
    move: {
        from: string;
        to: string;
        promotion?: string;
    };
    fen: string;
}
export interface GameResponse {
    success: boolean;
    data?: GameState;
    error?: {
        message: string;
        code: string;
    };
}
//# sourceMappingURL=game.d.ts.map