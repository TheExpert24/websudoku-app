# WebSudoku Desktop

A desktop Sudoku game application with single-player and multiplayer modes, featuring Spotify integration for music while you play.

## Features

- **Single Player Mode**: Classic Sudoku with multiple difficulty levels
- **Multiplayer Mode**: Play against friends in real-time
- **Spotify Integration**: Listen to your music while playing
- **Cross-Platform**: Available for Windows, macOS, and Linux
- **Dark/Light Mode**: Automatic theme detection

## Installation

### Download Pre-built App
1. Go to the Releases section
2. Download the appropriate version for your operating system:
   - **macOS**: Download the `.dmg` file
   - **Windows**: Download the `.exe` installer
   - **Linux**: Download the `.AppImage` file

### Build from Source

#### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

#### Steps
1. Clone or download this repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run in development mode:
   ```bash
   npm start
   ```
4. Build for distribution:
   ```bash
   # Build for current platform
   npm run build
   
   # Build for specific platforms
   npm run build-mac    # macOS
   npm run build-win    # Windows
   npm run build-linux  # Linux
   ```

## How to Play

### Single Player
1. Select "Single Player" mode
2. Choose your difficulty level
3. Fill in the Sudoku grid following standard Sudoku rules
4. Each row, column, and 3x3 box must contain digits 1-9

### Multiplayer
1. Select "Multiplayer" mode
2. Wait for another player to join
3. Take turns filling in the grid
4. The player with fewer mistakes wins!

### Spotify Integration
1. Click the "Soundwave Options" button
2. Choose "Connect to Spotify" to link your account
3. Or choose "Play Soundwaves" for ambient background audio

## Keyboard Shortcuts

- **F2**: New Game
- **Cmd/Ctrl + R**: Reload
- **Cmd/Ctrl + Q**: Quit
- **F11**: Toggle Fullscreen (Windows/Linux)
- **Ctrl+Cmd+F**: Toggle Fullscreen (macOS)

## System Requirements

- **macOS**: 10.13 or later
- **Windows**: Windows 7 or later
- **Linux**: Most modern distributions

## Development

To contribute or modify the app:

1. Install dependencies: `npm install`
2. Run in development: `npm start`
3. The app will automatically reload when you make changes

## License

MIT License - see LICENSE file for details