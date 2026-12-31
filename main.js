const { app, BrowserWindow, shell } = require("electron");
app.whenReady().then(() => {
  const win = new BrowserWindow({ width: 620, height: 800, autoHideMenuBar: true });
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("https://")) shell.openExternal(url);
    return { action: "deny" };
  });
  win.loadFile("index.html");
});
app.on("window-all-closed", () => app.quit());
