# Game Architecture Design

## Module Structure

### Core Modules

#### game.js
The core game logic module that handles:
- Grid creation and management (4x4)
- Tile movement and merging
- Score calculation
- Win/loss detection

**Key Functions:**
- `initGame()`: Creates initial state with two random tiles
- `move(state, direction)`: Processes moves in 4 directions (0=up, 1=right, 2=down, 3=left)
- `getGrid(state)`: Returns current grid array
- `getScore(state)`: Returns current score
- `getHighestTile(state)`: Returns maximum tile value
- `isGameOver(state)`: Checks if no moves are possible
- `hasWon(state)`: Checks if 2048 tile exists

**Algorithm:**
- Sliding: Non-zero tiles move to one end
- Merging: Adjacent equal tiles combine and double
- Scoring: Points added for each merge

#### game-state.js
State management module that wraps game.js with additional utilities:
- `startNewGame()`: Creates fresh game state
- `addRandomTile(state)`: Adds 2 (90%) or 4 (10%) to random empty cell
- `isValidMove(state, direction)`: Tests if a move changes the grid
- `canMove(state)`: Checks if any direction allows a valid move

### UI Module

#### ui.js
User interface handler:
- Renders grid tiles with appropriate colors
- Updates score displays
- Shows game state messages
- Handles input events

#### main.js
Application entry point:
- Initializes game state
- Connects UI to game logic
- Processes user input

## Data Flow

```
User Input
    ↓
UI Handler
    ↓
Game.move()
    ↓
Game Logic (slide/merge)
    ↓
Return Result
    ↓
UI Update
    ↓
New Display
```

## Color Scheme

Tiles use a progressive color scheme:
- Powers of 2: Pale yellow to light orange
- Higher tiles: Orange to red gradient
- Super tiles (2048+): Special gold/color

## Error Handling

- Invalid moves are ignored (no grid change)
- Win message shown once on reaching 2048
- Game over shown when no moves possible
- Keep playing option available after win

## Extensibility

- GRID_SIZE constant allows different grid sizes
- Direction enum (0-3) can be extended
- Color scheme is CSS-based and easily modifiable
