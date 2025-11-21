import { PIECES, COLORS } from '../logic/Constants.js';

const PIECE_SYMBOLS = {
    [COLORS.WHITE]: {
        [PIECES.PAWN]: '♙',
        [PIECES.ROOK]: '♖',
        [PIECES.KNIGHT]: '♘',
        [PIECES.BISHOP]: '♗',
        [PIECES.QUEEN]: '♕',
        [PIECES.KING]: '♔',
    },
    [COLORS.BLACK]: {
        [PIECES.PAWN]: '♟',
        [PIECES.ROOK]: '♜',
        [PIECES.KNIGHT]: '♞',
        [PIECES.BISHOP]: '♝',
        [PIECES.QUEEN]: '♛',
        [PIECES.KING]: '♚',
    }
};

export class ChessboardUI {
    constructor(element, gameState) {
        this.element = element;
        this.gameState = gameState;
        this.render();
    }

    render() {
        this.element.innerHTML = '';
        const board = this.gameState.getBoard();
        const selected = this.gameState.selectedSquare;

        const container = document.createElement('div');
        container.className = 'game-container';

        const statusBar = document.createElement('div');
        statusBar.className = 'status-bar';
        statusBar.textContent = `Current Turn: ${this.gameState.turn.toUpperCase()}`;
        container.appendChild(statusBar);

        const boardEl = document.createElement('div');
        boardEl.className = 'chessboard';

        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const square = document.createElement('div');
                const isWhite = (row + col) % 2 === 0;
                square.className = `square ${isWhite ? 'white' : 'black'}`;

                if (selected && selected.row === row && selected.col === col) {
                    square.classList.add('selected');
                }

                square.dataset.row = row;
                square.dataset.col = col;

                const piece = board[row][col];
                if (piece) {
                    const pieceSpan = document.createElement('span');
                    pieceSpan.className = 'piece';
                    pieceSpan.textContent = PIECE_SYMBOLS[piece.color][piece.type];
                    square.appendChild(pieceSpan);
                }

                square.addEventListener('click', () => this.handleSquareClick(row, col));
                boardEl.appendChild(square);
            }
        }

        container.appendChild(boardEl);
        this.element.appendChild(container);
    }

    handleSquareClick(row, col) {
        const result = this.gameState.selectSquare(row, col);
        this.render();
    }
}
