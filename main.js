const { app, BrowserWindow, Menu, shell, session } = require('electron');
const path = require('path');

const HOTSTAR_URL = 'https://www.jiohotstar.com/';
const ALLOWED_HOSTS = new Set(['www.jiohotstar.com', 'jiohotstar.com']);

function isAllowed(url) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' && (
      ALLOWED_HOSTS.has(parsed.hostname) || parsed.hostname.endsWith('.jiohotstar.com')
    );
  } catch {
    return false;
  }
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 900,
    minHeight: 600,
    backgroundColor: '#08090d',
    title: 'JioHotstar Desktop',
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      spellcheck: false
    }
  });

  win.loadURL(HOTSTAR_URL);

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (isAllowed(url)) {
      return { action: 'allow' };
    }
    shell.openExternal(url);
    return { action: 'deny' };
  });

  win.webContents.on('will-navigate', (event, url) => {
    if (!isAllowed(url)) {
      event.preventDefault();
      shell.openExternal(url);
    }
  });

  win.webContents.on('will-attach-webview', (event) => event.preventDefault());

  const menu = Menu.buildFromTemplate([
    {
      label: 'Navigation',
      submenu: [
        { label: 'Home', accelerator: 'Alt+Home', click: () => win.loadURL(HOTSTAR_URL) },
        { label: 'Reload', accelerator: 'Ctrl+R', click: () => win.webContents.reload() },
        { label: 'Back', accelerator: 'Alt+Left', click: () => { if (win.webContents.canGoBack()) win.webContents.goBack(); } },
        { label: 'Forward', accelerator: 'Alt+Right', click: () => { if (win.webContents.canGoForward()) win.webContents.goForward(); } },
        { type: 'separator' },
        { label: 'Exit', role: 'quit' }
      ]
    },
    {
      label: 'View',
      submenu: [
        { label: 'Toggle Full Screen', role: 'togglefullscreen' },
        { label: 'Zoom In', accelerator: 'Ctrl++', click: () => win.webContents.setZoomLevel(win.webContents.getZoomLevel() + 0.5) },
        { label: 'Zoom Out', accelerator: 'Ctrl+-', click: () => win.webContents.setZoomLevel(win.webContents.getZoomLevel() - 0.5) },
        { label: 'Reset Zoom', accelerator: 'Ctrl+0', click: () => win.webContents.setZoomLevel(0) },
        { label: 'DevTools', role: 'toggleDevTools' }
      ]
    }
  ]);
  Menu.setApplicationMenu(menu);

  win.on('page-title-updated', (event) => {
    event.preventDefault();
    win.setTitle('JioHotstar Desktop');
  });
}

app.whenReady().then(() => {
  // No ad injection or ad-blocking is performed. The official website controls its own ads.
  session.defaultSession.setPermissionRequestHandler((_wc, permission, callback) => {
    const allowed = ['media', 'fullscreen', 'pointerLock'].includes(permission);
    callback(allowed);
  });

  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
