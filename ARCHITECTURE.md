# 2048 Game Architecture

## Overview
A standard 2048 game implementation using a 4x4 grid with arrow key controls.

## Module Structure

### 1. `game.js` - Core Game Logic
**Responsibility:**
- Grid management (4x4 array)
- Tile movement (slide in direction)
- Tile merging (same values combine, double value)
- Score tracking and high tile tracking
- Game state validation (win/loss detection)

**Interfaces:**
- `initGame()` - Initialize new game state
- `move(direction)` - Slide tiles in direction (0: up, 1: right, 2: down, 3: left)
- `getGrid()` - Return current grid state
- `getScore()` - Return current score
- `getHighestTile()` - Return highest tile value
- `isGameOver()` - Check if game ended
- `hasWon()` - Check if 2048 tile reached

### 2. `game-state.js` - State Management
**Responsibility:**
- Game initialization with two starting tiles
- New tile generation (value 2 or 4 in random empty cell)
- Win condition tracking
- Game over detection (no valid moves)

**Interfaces:**
- `startNewGame()` - Reset and initialize
- `addRandomTile()` - Place new tile after move
- `isValidMove()` - Check if move is possible
- `canMove()` - Check if any moves remain

### 3. `ui.js` - User Interface
**Responsibility:**
- HTML grid rendering
- CSS styling for tiles (colors, borders)
- Keyboard input handling (arrow keys)
- Score display updates
- Game over / win message display

**Interfaces:**
- `renderGrid(grid)` - Draw grid with tile values
- `updateScore(score)` - Update score display
- `updateHighScore(highScore)` - Update high score display
- `handleInput(event)` - Process arrow key presses
- `showGameOver()` - Display game over state
- `showWin()` - Display win message

### 4. `main.js` - Entry Point
**Responsibility:**
- Initialize game components
- Wire up event listeners
- Coordinate between modules

## File Structure
```
2048-game/
├── index.html          # Main HTML structure
├── styles.css          # Tile styling, colors, animations
├── game.js             # Core game logic module
├── game-state.js       # State management module
├── ui.js               # UI and input handling
└── main.js             # Application entry point
```

## Game Rules
- Grid: 4x4 cells
- Tiles: Value 2 or 4 (powers of 2)
- Move: All tiles slide in pressed direction
- Merge: Adjacent equal tiles combine, doubling value
- New tile: After each move, spawn 2 (90%) or 4 (10%) in random empty cell
- Score: Sum of all merged tile values
- End: Game over when grid is full with no valid moves
