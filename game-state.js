const { initGame, move, getGrid, isGameOver, hasWon, GRID_SIZE } = require('./game');

function startNewGame() {
  return initGame();
}

function addRandomTile(state) {
  const emptyCells = [];
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (state.grid[r][c] === 0) {
        emptyCells.push({ r, c });
      }
    }
  }
  
  if (emptyCells.length === 0) return state;
  
  const { r, c } = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  const newGrid = state.grid.map(row => [...row]);
  newGrid[r][c] = Math.random() < 0.9 ? 2 : 4;
  
  return { grid: newGrid, score: state.score };
}

function isValidMove(state, direction) {
  const testGrid = state.grid.map(row => [...row]);
  
  const slideRow = (row) => {
    let filtered = row.filter(val => val !== 0);
    for (let i = 0; i < filtered.length - 1; i++) {
      if (filtered[i] === filtered[i + 1]) {
        filtered[i] *= 2;
        filtered[i + 1] = 0;
        i++;
      }
    }
    filtered = filtered.filter(val => val !== 0);
    while (filtered.length < GRID_SIZE) {
      filtered.push(0);
    }
    return filtered;
  };
  
  const transpose = (grid) => {
    const result = Array(GRID_SIZE).fill(null).map(() => Array(GRID_SIZE).fill(0));
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        result[r][c] = grid[c][r];
      }
    }
    return result;
  };
  
  if (direction === 0) {
    const transposed = transpose(testGrid);
    for (let r = 0; r < GRID_SIZE; r++) {
      const original = transposed[r].join(',');
      const slide = slideRow(transposed[r]);
      const result = slide;
      if (original !== result.join(',')) return true;
    }
  } else if (direction === 1) {
    for (let r = 0; r < GRID_SIZE; r++) {
      const original = testGrid[r].join(',');
      const reversed = testGrid[r].slice().reverse();
      const slide = slideRow(reversed);
      const result = slide.reverse();
      if (original !== result.join(',')) return true;
    }
  } else if (direction === 2) {
    const transposed = transpose(testGrid);
    for (let r = 0; r < GRID_SIZE; r++) {
      const original = transposed[r].join(',');
      const reversed = transposed[r].slice().reverse();
      const slide = slideRow(reversed);
      const result = slide.reverse();
      if (original !== result.join(',')) return true;
    }
  } else if (direction === 3) {
    for (let r = 0; r < GRID_SIZE; r++) {
      const original = testGrid[r].join(',');
      const slide = slideRow(testGrid[r]);
      if (original !== slide.join(',')) return true;
    }
  }
  
  return false;
}

function canMove(state) {
  for (let direction = 0; direction < 4; direction++) {
    if (isValidMove(state, direction)) {
      return true;
    }
  }
  return false;
}

module.exports = {
  startNewGame,
  addRandomTile,
  isValidMove,
  canMove
};
