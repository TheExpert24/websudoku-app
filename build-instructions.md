# Build Instructions for WebSudoku Desktop App

## Quick Start

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run in Development Mode**:
   ```bash
   npm start
   ```

3. **Build for Distribution**:
   ```bash
   # Build for current platform
   npm run build
   
   # Build for specific platforms
   npm run build-mac    # macOS (.dmg)
   npm run build-win    # Windows (.exe)
   npm run build-linux  # Linux (.AppImage)
   ```

## Distribution Files

After building, you'll find the distributable files in the `dist/` folder:

- **macOS**: `WebSudoku-1.0.0.dmg`
- **Windows**: `WebSudoku Setup 1.0.0.exe`
- **Linux**: `WebSudoku-1.0.0.AppImage`

## App Store Distribution

### macOS App Store
1. Build with: `npm run build-mac`
2. Sign the app with your Apple Developer certificate
3. Upload to App Store Connect

### Microsoft Store
1. Build with: `npm run build-win`
2. Package as MSIX using the Windows App SDK
3. Submit to Microsoft Partner Center

### Linux Repositories
1. Build with: `npm run build-linux`
2. Submit AppImage to various Linux software repositories
3. Consider creating Snap or Flatpak packages

## Features Included

✅ Cross-platform desktop app (Windows, macOS, Linux)
✅ Single-player Sudoku with multiple difficulty levels
✅ Real-time multiplayer mode
✅ Spotify music integration
✅ Dark/Light theme support
✅ Native desktop menus and shortcuts
✅ Auto-updater ready (configure in electron-builder)
✅ Offline functionality

## Technical Details

- **Framework**: Electron
- **Backend**: Node.js with WebSocket support
- **Frontend**: Vanilla HTML/CSS/JavaScript
- **Build Tool**: electron-builder
- **Package Size**: ~150MB (includes Chromium runtime)

Your web-based Sudoku game is now a fully functional desktop application!