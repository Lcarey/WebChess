import { COLORS, PIECES } from './Constants.js';

export class Rules {
    static isLegalMove(board, fromRow, fromCol, toRow, toCol, turnColor) {
        const piece = board.getPiece(fromRow, fromCol);
        const target = board.getPiece(toRow, toCol);

        if (!piece) return false;
        if (piece.color !== turnColor) return false;
        if (target && target.color === piece.color) return false; // Cannot capture own piece

        const dRow = toRow - fromRow;
        const dCol = toCol - fromCol;

        switch (piece.type) {
            case PIECES.PAWN:
                return this.isPawnMove(board, piece, fromRow, fromCol, toRow, toCol, dRow, dCol, target);
            case PIECES.ROOK:
                return this.isRookMove(board, fromRow, fromCol, dRow, dCol);
            case PIECES.KNIGHT:
                return this.isKnightMove(dRow, dCol);
            case PIECES.BISHOP:
                return this.isBishopMove(board, fromRow, fromCol, dRow, dCol);
            case PIECES.QUEEN:
                return this.isQueenMove(board, fromRow, fromCol, dRow, dCol);
            case PIECES.KING:
                return this.isKingMove(dRow, dCol);
            default:
                return false;
        }
    }

    static isPawnMove(board, piece, r1, c1, r2, c2, dr, dc, target) {
        const direction = piece.color === COLORS.WHITE ? -1 : 1;
        const startRow = piece.color === COLORS.WHITE ? 6 : 1;

        // Forward move
        if (dc === 0) {
            if (dr === direction && !target) return true;
            if (dr === direction * 2 && r1 === startRow && !target && !board.getPiece(r1 + direction, c1)) return true;
        }
        // Capture
        else if (Math.abs(dc) === 1 && dr === direction && target) {
            return true;
        }

        return false;
    }

    static isRookMove(board, r1, c1, dr, dc) {
        if (dr !== 0 && dc !== 0) return false;
        return this.isPathClear(board, r1, c1, dr, dc);
    }

    static isKnightMove(dr, dc) {
        return (Math.abs(dr) === 2 && Math.abs(dc) === 1) || (Math.abs(dr) === 1 && Math.abs(dc) === 2);
    }

    static isBishopMove(board, r1, c1, dr, dc) {
        if (Math.abs(dr) !== Math.abs(dc)) return false;
        return this.isPathClear(board, r1, c1, dr, dc);
    }

    static isQueenMove(board, r1, c1, dr, dc) {
        if (dr !== 0 && dc !== 0 && Math.abs(dr) !== Math.abs(dc)) return false;
        return this.isPathClear(board, r1, c1, dr, dc);
    }

    static isKingMove(dr, dc) {
        return Math.abs(dr) <= 1 && Math.abs(dc) <= 1;
    }

    static isPathClear(board, r1, c1, dr, dc) {
        const stepR = dr === 0 ? 0 : dr > 0 ? 1 : -1;
        const stepC = dc === 0 ? 0 : dc > 0 ? 1 : -1;

        let r = r1 + stepR;
        let c = c1 + stepC;

        while (r !== r1 + dr || c !== c1 + dc) {
            if (board.getPiece(r, c)) return false;
            r += stepR;
            c += stepC;
        }
        return true;
    }
}
