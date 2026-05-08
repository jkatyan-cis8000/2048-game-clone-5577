const game = require('./game');
const gameState = require('./game-state');
const UI = require('./ui');

let currentState = null;

function init() {
  currentState = gameState.startNewGame();
  updateDisplay();
  UI.setupInput(handleInput);
}

function handleInput(action) {
  if (action === 'new') {
    currentState = gameState.startNewGame();
    updateDisplay();
    return;
  }
  
  if (UI.isGameOver() || (UI.isGameWon() && action !== 'down')) {
    return;
  }
  
  const directionMap = {
    'up': 0,
    'right': 1,
    'down': 2,
    'left': 3
  };
  
  const direction = directionMap[action];
  const result = game.move(currentState, direction);
  
  if (result.moved) {
    currentState = result;
    gameState.addRandomTile(currentState);
    updateDisplay();
    
    if (game.hasWon(currentState) && !UI.isGameWon()) {
      UI.showMessage('You Win!', true, false);
    } else if (game.isGameOver(currentState)) {
      UI.showMessage('Game Over!', false, true);
    }
  }
}

function updateDisplay() {
  UI.renderGrid(game.getGrid(currentState));
  UI.updateScore(game.getScore(currentState));
}

init();
