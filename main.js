const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');
const { spawn } = require('child_process');

let mainWindow;
let serverProcess;

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1200,
        height: 800,
        minWidth: 800,
        minHeight: 600,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            enableRemoteModule: false
        },
        icon: path.join(__dirname, 'image.png'),
        show: false,
        titleBarStyle: process.platform === 'darwin' ? 'hiddenInset' : 'default'
    });

    // Start the server
    startServer();

    // Load the app after a short delay to ensure server is ready
    setTimeout(() => {
        mainWindow.loadURL('http://localhost:3000');
    }, 2000);

    mainWindow.once('ready-to-show', () => {
        mainWindow.show();
    });

    mainWindow.on('closed', () => {
        mainWindow = null;
        if (serverProcess) {
            serverProcess.kill();
        }
    });

    // Create application menu
    createMenu();
}

function startServer() {
    serverProcess = spawn('node', ['server.js'], {
        cwd: __dirname,
        stdio: 'inherit'
    });

    serverProcess.on('error', (err) => {
        console.error('Failed to start server:', err);
    });
}

function createMenu() {
    const template = [
        {
            label: 'WebSudoku',
            submenu: [
                {
                    label: 'About WebSudoku',
                    role: 'about'
                },
                { type: 'separator' },
                {
                    label: 'Quit',
                    accelerator: process.platform === 'darwin' ? 'Cmd+Q' : 'Ctrl+Q',
                    click: () => {
                        app.quit();
                    }
                }
            ]
        },
        {
            label: 'Game',
            submenu: [
                {
                    label: 'New Game',
                    accelerator: 'F2',
                    click: () => {
                        mainWindow.webContents.executeJavaScript('location.reload()');
                    }
                },
                { type: 'separator' },
                {
                    label: 'Easy',
                    type: 'radio',
                    checked: true,
                    click: () => {
                        mainWindow.webContents.executeJavaScript(`
                            const diffSelect = document.getElementById('difficulty-select');
                            if (diffSelect) {
                                diffSelect.value = 'Easy';
                                diffSelect.dispatchEvent(new Event('change'));
                            }
                        `);
                    }
                },
                {
                    label: 'Medium',
                    type: 'radio',
                    click: () => {
                        mainWindow.webContents.executeJavaScript(`
                            const diffSelect = document.getElementById('difficulty-select');
                            if (diffSelect) {
                                diffSelect.value = 'Medium';
                                diffSelect.dispatchEvent(new Event('change'));
                            }
                        `);
                    }
                },
                {
                    label: 'Hard',
                    type: 'radio',
                    click: () => {
                        mainWindow.webContents.executeJavaScript(`
                            const diffSelect = document.getElementById('difficulty-select');
                            if (diffSelect) {
                                diffSelect.value = 'Hard';
                                diffSelect.dispatchEvent(new Event('change'));
                            }
                        `);
                    }
                }
            ]
        },
        {
            label: 'View',
            submenu: [
                {
                    label: 'Reload',
                    accelerator: 'CmdOrCtrl+R',
                    click: () => {
                        mainWindow.webContents.reload();
                    }
                },
                {
                    label: 'Toggle Developer Tools',
                    accelerator: process.platform === 'darwin' ? 'Alt+Cmd+I' : 'Ctrl+Shift+I',
                    click: () => {
                        mainWindow.webContents.toggleDevTools();
                    }
                },
                { type: 'separator' },
                {
                    label: 'Actual Size',
                    accelerator: 'CmdOrCtrl+0',
                    role: 'resetZoom'
                },
                {
                    label: 'Zoom In',
                    accelerator: 'CmdOrCtrl+Plus',
                    role: 'zoomIn'
                },
                {
                    label: 'Zoom Out',
                    accelerator: 'CmdOrCtrl+-',
                    role: 'zoomOut'
                },
                { type: 'separator' },
                {
                    label: 'Toggle Fullscreen',
                    accelerator: process.platform === 'darwin' ? 'Ctrl+Cmd+F' : 'F11',
                    role: 'togglefullscreen'
                }
            ]
        }
    ];

    const menu = Menu.buildFromTemplate(template);
    Menu.setApplicationMenu(menu);
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
    if (serverProcess) {
        serverProcess.kill();
    }
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
    }
});

app.on('before-quit', () => {
    if (serverProcess) {
        serverProcess.kill();
    }
});