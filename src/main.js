import { GameState } from './logic/GameState.js';
import { ChessboardUI } from './ui/Chessboard.js';

const app = document.getElementById('app');
const gameState = new GameState();
new ChessboardUI(app, gameState);
