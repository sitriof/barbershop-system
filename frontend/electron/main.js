// electron/main.js
const { app, BrowserWindow } = require('electron');
const path = require('node:path');

require('@electron/remote/main').initialize();   // habilita @electron/remote

function createWindow () {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
    },
  });

  require('@electron/remote/main').enable(win.webContents);

  const devUrl = process.env.VITE_DEV_SERVER_URL;   // vite dev
  if (devUrl) {
    win.loadURL(devUrl);                    // modo desarrollo
  } else {
    // producción: index.html empaquetado en dist/
    win.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
  }
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
app.on('activate',          () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
