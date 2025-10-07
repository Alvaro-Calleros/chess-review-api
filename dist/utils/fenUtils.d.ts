export interface FenComponents {
    piecePlacement: string;
    activeColor: 'w' | 'b';
    castlingRights: string;
    enPassantTarget: string;
    halfmoveClock: number;
    fullmoveNumber: number;
}
export declare function parseFen(_fen: string): FenComponents;
export declare function isValidFen(fen: string): boolean;
export declare function fenToBoard(_fen: string): string[][];
export declare function boardToFen(_board: string[][], _activeColor: 'w' | 'b', _castlingRights: string, _enPassantTarget: string, _halfmoveClock: number, _fullmoveNumber: number): string;
//# sourceMappingURL=fenUtils.d.ts.map