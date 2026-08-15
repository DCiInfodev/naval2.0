const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

// Security: disable remote-module, enable context-isolation
app.commandLine.appendSwitch('disable-site-isolation-trials');

function createWindow() {
  const win = new BrowserWindow({
    width:           1024,
    height:          768,
    minWidth:        800,
    minHeight:       600,
    resizable:       true,
    title:           'Batalha Naval',
    backgroundColor: '#021b33',
    icon:            path.join(__dirname, 'icon.ico'),
    webPreferences: {
      nodeIntegration:     false,
      contextIsolation:    true,
      sandbox:             true,
      preload:             path.join(__dirname, 'preload.js'),
      webSecurity:         true,
      allowRunningInsecureContent: false,
    },
  });

  // Remove default menu (keep only Dev Tools in dev mode)
  if (process.env.NODE_ENV === 'development') {
    win.webContents.openDevTools({ mode: 'detach' });
  } else {
    Menu.setApplicationMenu(null);
  }

  win.loadFile('nav01.html');

  win.webContents.on('did-finish-load', () => {
    win.setTitle('Batalha Naval');
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
