const GRID_SIZE = 4;

function createEmptyGrid() {
  return Array(GRID_SIZE).fill(null).map(() => Array(GRID_SIZE).fill(0));
}

function initGame() {
  const grid = createEmptyGrid();
  let score = 0;
  
  const addRandomTile = (state) => {
    const emptyCells = [];
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        if (state.grid[r][c] === 0) {
          emptyCells.push({ r, c });
        }
      }
    }
    
    if (emptyCells.length === 0) return;
    
    const { r, c } = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    state.grid[r][c] = Math.random() < 0.9 ? 2 : 4;
  };
  
  addRandomTile({ grid, score });
  addRandomTile({ grid, score });
  
  return { grid, score };
}

function move(state, direction) {
  const newGrid = state.grid.map(row => [...row]);
  let score = state.score;
  let moved = false;
  
  const slideRow = (row) => {
    let filtered = row.filter(val => val !== 0);
    for (let i = 0; i < filtered.length - 1; i++) {
      if (filtered[i] === filtered[i + 1]) {
        filtered[i] *= 2;
        score += filtered[i];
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
    const transposed = transpose(newGrid);
    for (let r = 0; r < GRID_SIZE; r++) {
      const slide = slideRow(transposed[r]);
      if (transposed[r].join(',') !== slide.join(',')) moved = true;
      transposed[r] = slide;
    }
    const result = transpose(transposed);
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        if (newGrid[r][c] !== result[r][c]) moved = true;
        newGrid[r][c] = result[r][c];
      }
    }
  } else if (direction === 1) {
    for (let r = 0; r < GRID_SIZE; r++) {
      const reversed = newGrid[r].slice().reverse();
      const slide = slideRow(reversed);
      const result = slide.reverse();
      if (newGrid[r].join(',') !== result.join(',')) moved = true;
      newGrid[r] = result;
    }
  } else if (direction === 2) {
    const transposed = transpose(newGrid);
    for (let r = 0; r < GRID_SIZE; r++) {
      const reversed = transposed[r].slice().reverse();
      const slide = slideRow(reversed);
      const result = slide.reverse();
      if (transposed[r].join(',') !== result.join(',')) moved = true;
      transposed[r] = result;
    }
    const result = transpose(transposed);
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        if (newGrid[r][c] !== result[r][c]) moved = true;
        newGrid[r][c] = result[r][c];
      }
    }
  } else if (direction === 3) {
    for (let r = 0; r < GRID_SIZE; r++) {
      const slide = slideRow(newGrid[r]);
      if (newGrid[r].join(',') !== slide.join(',')) moved = true;
      newGrid[r] = slide;
    }
  }
  
  return { grid: newGrid, score, moved };
}

function getGrid(state) {
  return state.grid;
}

function getScore(state) {
  return state.score;
}

function getHighestTile(state) {
  let max = 0;
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (state.grid[r][c] > max) {
        max = state.grid[r][c];
      }
    }
  }
  return max;
}

function isGameOver(state) {
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (state.grid[r][c] === 0) return false;
      if (c < GRID_SIZE - 1 && state.grid[r][c] === state.grid[r][c + 1]) return false;
      if (r < GRID_SIZE - 1 && state.grid[r][c] === state.grid[r + 1][c]) return false;
    }
  }
  return true;
}

function hasWon(state) {
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (state.grid[r][c] === 2048) return true;
    }
  }
  return false;
}

module.exports = {
  initGame,
  move,
  getGrid,
  getScore,
  getHighestTile,
  isGameOver,
  hasWon,
  GRID_SIZE
};
