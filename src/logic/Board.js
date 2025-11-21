import { COLORS, PIECES, BOARD_SIZE } from './Constants.js';

export class Board {
    constructor() {
        this.grid = this.initializeBoard();
    }

    initializeBoard() {
        const grid = Array(BOARD_SIZE).fill(null).map(() => Array(BOARD_SIZE).fill(null));

        // Initialize Pawns
        for (let i = 0; i < BOARD_SIZE; i++) {
            grid[1][i] = { type: PIECES.PAWN, color: COLORS.BLACK };
            grid[6][i] = { type: PIECES.PAWN, color: COLORS.WHITE };
        }

        // Initialize Pieces
        const backRow = [
            PIECES.ROOK, PIECES.KNIGHT, PIECES.BISHOP, PIECES.QUEEN,
            PIECES.KING, PIECES.BISHOP, PIECES.KNIGHT, PIECES.ROOK
        ];

        for (let i = 0; i < BOARD_SIZE; i++) {
            grid[0][i] = { type: backRow[i], color: COLORS.BLACK };
            grid[7][i] = { type: backRow[i], color: COLORS.WHITE };
        }

        return grid;
    }

    getPiece(row, col) {
        if (row < 0 || row >= BOARD_SIZE || col < 0 || col >= BOARD_SIZE) return null;
        return this.grid[row][col];
    }

    movePiece(fromRow, fromCol, toRow, toCol) {
        const piece = this.grid[fromRow][fromCol];
        this.grid[toRow][toCol] = piece;
        this.grid[fromRow][fromCol] = null;
    }
}
