export interface Move {
    from: string;
    to: string;
    promotion?: string;
}
export interface UCIMove {
    uci: string;
    san?: string;
}
export declare function algebraicToUci(_move: string, _fen: string): string;
export declare function uciToAlgebraic(_uci: string, _fen: string): string;
export declare function moveToUci(move: Move): string;
export declare function uciToMove(uci: string): Move;
export declare function isValidMoveFormat(move: Move): boolean;
//# sourceMappingURL=moveConverter.d.ts.map