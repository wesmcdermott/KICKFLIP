const { app, BrowserWindow, Menu } = require('electron');

let win = null;

function createWindow() {
  win = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 800,
    minHeight: 600,
    titleBarStyle: process.platform === 'darwin' ? 'hiddenInset' : 'default',
    backgroundColor: '#0f0f0f',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    }
  });
  win.loadFile('index.html');
  win.on('closed', () => { win = null; });
}

// macOS needs a proper app menu with quit role for a clean exit.
// Setting the menu to null removes the quit plumbing and causes a crash popup.
const menuTemplate = process.platform === 'darwin' ? [{
  label: 'Kickflip',
  submenu: [
    { role: 'about' },
    { type: 'separator' },
    { role: 'hide' },
    { role: 'hideOthers' },
    { role: 'unhide' },
    { type: 'separator' },
    { role: 'quit' }
  ]
}, {
  label: 'Edit',
  submenu: [
    { role: 'cut' },
    { role: 'copy' },
    { role: 'paste' },
    { role: 'selectAll' }
  ]
}] : [];

Menu.setApplicationMenu(Menu.buildFromTemplate(menuTemplate));

app.whenReady().then(createWindow);

// Give the renderer a moment to run its beforeunload cleanup,
// then destroy the window so the process can exit cleanly.
app.on('before-quit', () => {
  if (win) {
    win.removeAllListeners('close');
    win.close();
  }
});

app.on('window-all-closed', () => {
  app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
