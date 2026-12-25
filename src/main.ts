import { app, BrowserWindow, ipcMain } from "electron";
import path from "path";
import { createMarket } from "./simulation/market";
import { startGameLoop } from "./game-loop";
import { formatDollars } from "./util/format";

const createWindow = () => {
  const win = new BrowserWindow({
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  })

  win.loadFile('index.html')

  return win
}

app.whenReady().then(() => {
  const win = createWindow()

  const market = createMarket();
  startGameLoop(market, (market) => {
    for (const company of market.companies) {
      console.log(`Tick ${market.tickCount}: ${company.name} ${formatDollars(company.priceCents)}`);
    }
  })

})

// Quit the app when all windows are closed
app.on('window-all-closed', () => {
  app.quit()
})