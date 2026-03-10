import { app, BrowserWindow, ipcMain } from "electron";
import path from "path";
import { Low } from "lowdb";
import { JSONFile } from "lowdb/node";
import type { Sale, DB } from "../global";

// --- Setup LowDB ---
const dbPath = path.join(app.getPath("userData"), "db.json");
const adapter = new JSONFile<DB>(dbPath);
const db = new Low<DB>(adapter, { sales: [] });

// --- Create BrowserWindow ---
function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
    },
  });

  win.loadURL("http://localhost:3000"); // Adjust if using production build
}

app.whenReady().then(createWindow);

// --- Helper Functions ---
async function saveSales(newSales: Sale[]) {
  await db.read();

  // Ensure DB exists
  if (!db.data) db.data = { sales: [] };
  if (!db.data.sales) db.data.sales = [];

  // Add only unique sales
  newSales.forEach((sale) => {
    const exists = db.data!.sales.some(
      (s) =>
        s.datetime === sale.datetime &&
        s.customer === sale.customer &&
        s.qty === sale.qty &&
        s.amount === sale.amount
    );

    if (!exists) db.data!.sales.push(sale);
  });

  await db.write();
  return true;
}

async function getSales(): Promise<Sale[]> {
  await db.read();
  if (!db.data) db.data = { sales: [] };
  if (!db.data.sales) db.data.sales = [];
  return db.data.sales;
}

async function deleteSale(datetime: string, customer: string) {
  await db.read();
  if (!db.data || !db.data.sales) return false;

  db.data.sales = db.data.sales.filter(
    (s) => !(s.datetime === datetime && s.customer === customer)
  );

  await db.write();
  return true;
}

// --- Electron IPC Handlers ---
ipcMain.handle("saveSales", (_event, sales: Sale[]) => saveSales(sales));
ipcMain.handle("getSales", () => getSales());
ipcMain.handle("deleteSale", (_event, sale: Sale) =>
  deleteSale(sale.datetime, sale.customer)
);