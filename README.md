# ♞ Chess

A local chess game built with React. Play against the Stockfish engine or pass-and-play with a friend on the same screen. It runs entirely in your browser, with no backend and no account.

![React](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss&logoColor=white)
![Stockfish](https://img.shields.io/badge/Engine-Stockfish_16-green)
![License](https://img.shields.io/badge/License-MIT-yellow)

<!-- Add a screenshot or GIF here:
![Gameplay screenshot](docs/screenshot.png)
-->

## Features

### Game modes
- **Play vs Computer**
  - Choose White, Black, or Random
  - Easy, Medium, and Hard difficulty
  - The computer replies automatically after your move
  - Undo (takes back your move and the computer's reply) and restart
- **Local Multiplayer (Pass and Play)**
  - Player 1 is White, Player 2 is Black, on the same screen
  - Turn indicator
  - Optional board rotation after each turn

### Chess rules and interaction
- Drag-and-drop **or** click-to-move
- Legal move validation, with dots on available moves and capture rings
- Check, checkmate, stalemate, and draw detection (insufficient material, threefold repetition, fifty-move rule)
- Castling, en passant, and pawn promotion (with a piece picker when dragging)
- Last-move and king-in-check highlighting
- Move history in standard algebraic notation
- Game over dialog with play again, undo, and menu options

### Extras
- Light and dark theme
- Four board color themes
- Autosave and resume using `localStorage`
- Responsive layout for desktop and mobile

## Tech stack

| Technology | Purpose |
| --- | --- |
| [React](https://react.dev) | UI and state management |
| [Vite](https://vitejs.dev) | Dev server and build tool |
| [Tailwind CSS](https://tailwindcss.com) | Styling and responsive design |
| [chess.js](https://github.com/jhlywa/chess.js) | Move generation, rules, and game state |
| [react-chessboard](https://github.com/Clariity/react-chessboard) | Interactive board with drag-and-drop |
| [Stockfish](https://github.com/nmrugg/stockfish.js) | Chess engine (WASM build) |
| Web Workers | Runs Stockfish off the main thread so the UI never freezes |

## Getting started

### Prerequisites
- [Node.js](https://nodejs.org) 18 or newer
- npm

### Installation

```bash
git clone https://github.com/<your-username>/chess-game.git
cd chess-game
npm install
npm run dev
```

Then open the URL shown in the terminal, usually <http://localhost:5173>.

> **Note:** `npm install` runs a postinstall script (`scripts/copy-engine.js`) that copies the single-threaded Stockfish WASM build from `node_modules` into `public/engines/stockfish/`. Look for the line `Stockfish copied (2 files)` in the install output.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Project structure

```
chess-game/
├── public/
│   └── engines/
│       └── stockfish/          # Stockfish WASM files (copied on install)
├── scripts/
│   └── copy-engine.js          # Copies the engine into public/
├── src/
│   ├── components/
│   │   ├── ChessBoard.jsx      # Board, move hints, click and drag handling
│   │   ├── GameControls.jsx    # Undo, restart, menu, board theme, rotation
│   │   ├── GameStatus.jsx      # Turn indicator, check, thinking state
│   │   ├── MoveHistory.jsx     # Scrollable move list
│   │   └── DifficultySelector.jsx
│   ├── hooks/
│   │   └── useChessGame.js     # Game state, engine replies, undo, autosave
│   ├── pages/
│   │   ├── Home.jsx            # Mode, difficulty, and color selection
│   │   └── Game.jsx            # Game screen and game over dialog
│   ├── utils/
│   │   └── themes.js           # Board colors and difficulty presets
│   ├── workers/
│   │   └── stockfish.worker.js # Promise wrapper around the Stockfish worker
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## How it works

Both modes share the same board and the same rules (chess.js). Only the opponent logic differs.

1. `useChessGame` keeps a single `Chess` instance and exposes `makeMove`, `undo`, and `reset`.
2. In multiplayer mode, `makeMove` is available to whoever's turn it is.
3. In computer mode, the player can only move on their own turn. After each move the hook sends the current FEN to Stockfish, which runs in a Web Worker, and applies the engine's reply when it arrives.
4. Undo and restart cancel any in-flight engine search so stale replies are ignored.
5. After every move the game is saved to `localStorage` as PGN, and it's cleared when the game ends.

### Difficulty levels

Difficulty is controlled by Stockfish's `Skill Level` option plus a search depth and time cap, defined in `src/utils/themes.js`:

| Level | Skill Level | Depth | Time per move |
| --- | --- | --- | --- |
| Easy | 1 | 2 | 150 ms |
| Medium | 8 | 8 | 500 ms |
| Hard | 18 | 16 | 1500 ms |

## Customization

- **Board colors:** add or edit entries in `BOARD_THEMES` in `src/utils/themes.js`. New themes appear in the dropdown automatically.
- **Difficulty:** tweak the `LEVELS` values in the same file.
- **Page colors:** edit the Tailwind classes in `src/index.css` (page background) and the components (cards, buttons).

## Troubleshooting

**The computer never moves.**
Check that `public/engines/stockfish/` contains `stockfish-nnue-16-single.js` and `stockfish-nnue-16-single.wasm`. If not, run `node scripts/copy-engine.js` manually, or reinstall with `npm install`.

**Blank screen after install.**
Open the browser console. Make sure you're on Node 18+ and that `react-chessboard` is pinned to `4.7.2`. Newer major versions changed the props API and will not work with this code.

## Roadmap

- [ ] Chess clock with time controls
- [ ] Sound effects for moves, captures, and check
- [ ] Piece set themes
- [ ] Export and import games as PGN
- [ ] Evaluation bar and move hints

## Contributing

Issues and pull requests are welcome. For larger changes, please open an issue first to discuss what you'd like to change.

1. Fork the repo
2. Create a branch: `git checkout -b feature/my-feature`
3. Commit your changes
4. Push the branch and open a pull request

## License

Released under the [MIT License](LICENSE). Note that Stockfish is licensed under the GPL v3, so check its terms if you plan to distribute a build that bundles it.

## Acknowledgements

- [Stockfish](https://stockfishchess.org) and [stockfish.js](https://github.com/nmrugg/stockfish.js)
- [chess.js](https://github.com/jhlywa/chess.js)
- [react-chessboard](https://github.com/Clariity/react-chessboard)