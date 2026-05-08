const UI = (function() {
  const GRID_SIZE = 4;
  const gridContainer = document.getElementById('grid-container');
  const scoreDisplay = document.getElementById('score');
  const bestScoreDisplay = document.getElementById('best-score');
  const gameMessage = document.getElementById('game-message');
  const messageText = document.getElementById('message-text');
  const restartBtn = document.getElementById('restart-btn');
  const retryBtn = document.getElementById('retry-btn');
  const keepPlayingBtn = document.getElementById('keep-playing-btn');
  
  let bestScore = 0;
  let gameWon = false;
  let gameLost = false;
  
  function renderGrid(grid) {
    const cells = gridContainer.querySelectorAll('.grid-cell');
    
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        const index = r * GRID_SIZE + c;
        const cell = cells[index];
        const value = grid[r][c];
        
        cell.className = 'grid-cell';
        cell.textContent = value === 0 ? '' : value;
        
        if (value > 0) {
          if (value <= 2048) {
            cell.classList.add(`tile-${value}`);
          } else {
            cell.classList.add('tile-super');
          }
          cell.classList.add('tile-new');
        }
      }
    }
  }
  
  function updateScore(score) {
    scoreDisplay.textContent = score;
    if (score > bestScore) {
      bestScore = score;
      bestScoreDisplay.textContent = bestScore;
    }
  }
  
  function showMessage(message, isWin = false, isLoss = false) {
    messageText.textContent = message;
    gameMessage.className = 'game-message';
    
    if (isWin) {
      gameMessage.classList.add('game-won');
      keepPlayingBtn.style.display = 'inline-block';
    }
    
    if (isLoss) {
      gameMessage.classList.add('game-over');
      keepPlayingBtn.style.display = 'none';
    }
    
    gameMessage.classList.add('active');
    gameWon = isWin;
    gameLost = isLoss;
  }
  
  function hideMessage() {
    gameMessage.classList.remove('active');
    gameWon = false;
    gameLost = false;
  }
  
  function isGameWon() {
    return gameWon;
  }
  
  function isGameOver() {
    return gameLost;
  }
  
  function reset() {
    bestScore = 0;
    scoreDisplay.textContent = '0';
    bestScoreDisplay.textContent = '0';
    hideMessage();
    
    const cells = gridContainer.querySelectorAll('.grid-cell');
    cells.forEach(cell => {
      cell.className = 'grid-cell';
      cell.textContent = '';
    });
    
    gameWon = false;
    gameLost = false;
  }
  
  function setupInput(handler) {
    document.addEventListener('keydown', (e) => {
      if (gameWon && e.key !== 'Enter') {
        return;
      }
      
      switch (e.key) {
        case 'ArrowUp':
          e.preventDefault();
          handler('up');
          break;
        case 'ArrowDown':
          e.preventDefault();
          handler('down');
          break;
        case 'ArrowLeft':
          e.preventDefault();
          handler('left');
          break;
        case 'ArrowRight':
          e.preventDefault();
          handler('right');
          break;
      }
    });
    
    restartBtn.addEventListener('click', () => {
      reset();
      handler('new');
    });
    
    retryBtn.addEventListener('click', () => {
      reset();
      handler('new');
    });
    
    keepPlayingBtn.addEventListener('click', () => {
      hideMessage();
    });
  }
  
  return {
    renderGrid,
    updateScore,
    showMessage,
    hideMessage,
    isGameWon,
    isGameOver,
    reset,
    setupInput
  };
})();
