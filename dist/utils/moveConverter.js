export function algebraicToUci(_move, _fen) {
    throw new Error('Algebraic to UCI conversion not implemented in Phase 1');
}
export function uciToAlgebraic(_uci, _fen) {
    throw new Error('UCI to algebraic conversion not implemented in Phase 1');
}
export function moveToUci(move) {
    return `${move.from}${move.to}${move.promotion || ''}`;
}
export function uciToMove(uci) {
    if (uci.length < 4) {
        throw new Error('Invalid UCI move format');
    }
    const result = {
        from: uci.substring(0, 2),
        to: uci.substring(2, 4)
    };
    if (uci.length > 4) {
        result.promotion = uci.substring(4, 5);
    }
    return result;
}
export function isValidMoveFormat(move) {
    const squarePattern = /^[a-h][1-8]$/;
    const promotionPattern = /^[qrbn]$/i;
    return (squarePattern.test(move.from) &&
        squarePattern.test(move.to) &&
        (!move.promotion || promotionPattern.test(move.promotion)));
}
//# sourceMappingURL=moveConverter.js.map