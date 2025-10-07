export function parseFen(_fen) {
    throw new Error('FEN parsing not implemented in Phase 1');
}
export function isValidFen(fen) {
    const parts = fen.trim().split(' ');
    return parts.length === 6;
}
export function fenToBoard(_fen) {
    throw new Error('FEN to board conversion not implemented in Phase 1');
}
export function boardToFen(_board, _activeColor, _castlingRights, _enPassantTarget, _halfmoveClock, _fullmoveNumber) {
    throw new Error('Board to FEN conversion not implemented in Phase 1');
}
//# sourceMappingURL=fenUtils.js.map