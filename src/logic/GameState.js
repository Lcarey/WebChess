import { Board } from './Board.js';
import { Rules } from './Rules.js';
import { COLORS } from './Constants.js';

export class GameState {
    constructor() {
        this.board = new Board();
        this.turn = COLORS.WHITE;
        this.selectedSquare = null; // { row, col }
    }

    selectSquare(row, col) {
        const piece = this.board.getPiece(row, col);

        // If selecting own piece
        if (piece && piece.color === this.turn) {
            this.selectedSquare = { row, col };
            return { success: true, action: 'select' };
        }

        // If moving to a square
        if (this.selectedSquare) {
            const fromRow = this.selectedSquare.row;
            const fromCol = this.selectedSquare.col;

            if (Rules.isLegalMove(this.board, fromRow, fromCol, row, col, this.turn)) {
                this.board.movePiece(fromRow, fromCol, row, col);
                this.switchTurn();
                this.selectedSquare = null;
                return { success: true, action: 'move' };
            }
        }

        // Deselect if invalid click
        this.selectedSquare = null;
        return { success: false, action: 'deselect' };
    }

    switchTurn() {
        this.turn = this.turn === COLORS.WHITE ? COLORS.BLACK : COLORS.WHITE;
    }

    getBoard() {
        return this.board.grid;
    }
}
