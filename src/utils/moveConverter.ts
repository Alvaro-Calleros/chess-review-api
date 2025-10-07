/**
 * Move format conversion utilities
 * TODO: Phase 2+ - Implement move format conversions
 */

export interface Move {
  from: string;
  to: string;
  promotion?: string;
}

export interface UCIMove {
  uci: string;
  san?: string;
}

// Unused params in Phase 1
export function algebraicToUci(_move: string, _fen: string): string {
  throw new Error('Algebraic to UCI conversion not implemented in Phase 1');
}

export function uciToAlgebraic(_uci: string, _fen: string): string {
  throw new Error('UCI to algebraic conversion not implemented in Phase 1');
}

/**
 * Convert move object to UCI string
 * TODO: Phase 2+ - Implement move object to UCI conversion
 */
export function moveToUci(move: Move): string {
  // Basic implementation for Phase 1
  return `${move.from}${move.to}${move.promotion || ''}`;
}

/**
 * Parse UCI string to move object
 * Only include 'promotion' if it exists to satisfy exactOptionalPropertyTypes
 */
export function uciToMove(uci: string): Move {
  if (uci.length < 4) {
    throw new Error('Invalid UCI move format');
  }

  const result: Move = {
    from: uci.substring(0, 2),
    to: uci.substring(2, 4)
  };

  if (uci.length > 4) {
    result.promotion = uci.substring(4, 5);
  }

  return result;
}

/**
 * Validate move format
 * TODO: Phase 2+ - Implement comprehensive move validation
 */
export function isValidMoveFormat(move: Move): boolean {
  const squarePattern = /^[a-h][1-8]$/;
  const promotionPattern = /^[qrbn]$/i;
  
  return (
    squarePattern.test(move.from) &&
    squarePattern.test(move.to) &&
    (!move.promotion || promotionPattern.test(move.promotion))
  );
}