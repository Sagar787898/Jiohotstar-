# JioHotstar Desktop — Premium Black

An unofficial Windows desktop wrapper that opens the **official JioHotstar website** in an Electron desktop window.

## Important
- This app does not inject its own advertisements.
- It does **not** remove, hide, or bypass advertisements served by JioHotstar.
- It does not bypass DRM, subscription checks, login, geographic restrictions, or download protections.
- You sign in only on the official JioHotstar website.
- This is an independent community project and is not affiliated with or endorsed by JioStar/JioHotstar.

## Requirements
- Windows 10/11, 64-bit
- Node.js 20 or later (LTS recommended)
- Internet connection

## Run from source
1. Install Node.js from https://nodejs.org/
2. Extract this project folder.
3. Open PowerShell in the project folder.
4. Run:

   ```powershell
   npm install
   npm start
   ```

## Build the Windows installer
Run in PowerShell from the project folder:

```powershell
npm install
npm run dist
```

The NSIS installer will be created in the `dist` folder:
`JioHotstar-Desktop-Setup-1.0.0.exe`

## Shortcuts
- `Alt + Home`: Open JioHotstar home
- `Ctrl + R`: Reload
- `Alt + Left / Right`: Back / Forward
- `F11` or View menu: Full screen (depending on Electron/Windows)
- `Ctrl + Plus / Minus / 0`: Zoom controls

## Notes
The installer is configured for Windows x64. The app requires an internet connection and a JioHotstar-compatible browser environment. If the service changes its website or supported browser requirements, compatibility may change.
