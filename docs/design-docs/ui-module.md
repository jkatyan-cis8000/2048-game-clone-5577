# UI Module Design

## Overview
This document describes the user interface module for the 2048 game clone, including HTML structure, CSS styling, and JavaScript logic.

## Architecture

### File Structure
```
workspace/
├── index.html      # Main HTML structure
├── styles.css      # Tile styling with colors and animations
├── ui.js          # UI logic and rendering
├── main.js        # Entry point
├── game.js        # Game logic module
└── game-state.js  # Game state management
```

### Components

#### index.html
- 4x4 grid container with 16 cells
- Score display showing current score and best score
- Restart button for new games
- Game message overlay for win/loss states

#### styles.css
- Tile colors based on values:
  - 2: pale yellow (#eee4da)
  - 4: light orange (#ede0c8)
  - 8: orange (#f2b179)
  - 16: dark orange (#f59563)
  - 32: red (#f67c5f)
  - 64: dark red (#f65e3b)
  - 128: pink (#edcf72)
  - 256: light pink (#edcc61)
  - 512: green (#edc850)
  - 1024: dark green (#edc53f)
  - 2048: gold (#edc22e)
  - >2048: super tile (#3c3a32)
- Animations for new tiles (appear) and merged tiles (pop)
- Responsive design for mobile devices

#### ui.js
- `renderGrid(grid)`: Renders the current grid state
- `updateScore(score)`: Updates score display
- `showMessage(message, isWin, isLoss)`: Shows win/loss messages
- `hideMessage()`: Hides game message
- `setupInput(handler)`: Handles arrow key inputs and buttons

#### main.js
- Entry point that initializes the game
- Connects UI with game logic
- Handles user input and updates display

## Integration with Game Modules

### game.js exports
- `initGame()`: Creates initial game state
- `move(state, direction)`: Processes moves
- `getGrid(state)`: Returns current grid
- `getScore(state)`: Returns current score
- `getHighestTile(state)`: Returns highest tile value
- `isGameOver(state)`: Checks if game is over
- `hasWon(state)`: Checks if 2048 tile is reached

### game-state.js exports
- `startNewGame()`: Creates new game state
- `addRandomTile(state)`: Adds random 2 or 4 tile
- `isValidMove(state, direction)`: Checks if move is valid
- `canMove(state)`: Checks if any moves are possible

## User Interaction Flow

1. User starts game via "New Game" button or page load
2. Game initializes with two random tiles
3. User presses arrow keys to move tiles
4. UI renders updated grid and score
5. If move successful, adds random tile
6. Checks for win/loss conditions
7. Shows appropriate message overlay

## Responsive Design

- Desktop: 500px width with 60px tiles
- Mobile: 320px width with 40px tiles
- Adjusted font sizes for smaller screens
- Touch-friendly button sizes
