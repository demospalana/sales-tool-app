import { app, BrowserWindow, ipcMain, protocol } from "electron";
import path from "path";
import { Low } from "lowdb";
import { JSONFile } from "lowdb/node";
import type { Sale, DB } from "../global";

let mainWindow: BrowserWindow | null = null;

// --- Setup LowDB ---
const dbPath = path.join(app.getPath("userData"), "db.json");
const adapter = new JSONFile<DB>(dbPath);
const db = new Low<DB>(adapter, { sales: [], users: [] });

async function initDB() {
  await db.read();
  db.data ||= { sales: [], users: [] };
  await db.write();
}
initDB();

// --- Create BrowserWindow ---
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    show: false, // show after ready
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
    },
  });

  mainWindow.once("ready-to-show", () => {
    mainWindow?.show();
  });

  if (app.isPackaged) {
    // --- Serve static Next.js export in production ---
    const outDir = path.join(__dirname, "../out");

    // 1. Intercept file protocol so Electron can load _next assets
    protocol.interceptFileProtocol("file", (request, callback) => {
      const url = request.url.replace("file://", "");
      if (url.includes("_next")) {
        const relativePath = url.split("_next/")[1];
        callback({ path: path.join(outDir, "_next", relativePath) });
      } else {
        callback({ path: url });
      }
    });

    // 2. Load the main index.html
    const indexPath = path.join(outDir, "index.html");
    mainWindow.loadFile(indexPath).catch((err) => {
      console.error("Failed to load index.html:", err);
    });
  } else {
    // --- Dev mode: use local Next.js server ---
    mainWindow.loadURL("http://localhost:3000");
    mainWindow.webContents.openDevTools();
  }

  mainWindow.webContents.on("did-fail-load", (_e, errorCode, errorDesc) => {
    console.error("Page failed to load:", errorCode, errorDesc);
  });

  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  // Register protocol before creating window
  protocol.registerFileProtocol("file", (request, callback) => {
    callback(request.url);
  });
  createWindow();
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

// -------------------
// LowDB Helpers
// -------------------
async function saveSales(newSales: Sale[]) {
  await db.read();
  db.data ||= { sales: [], users: [] };
  db.data.sales ||= [];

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
  db.data ||= { sales: [], users: [] };
  return db.data.sales || [];
}

async function deleteSale(datetime: string, customer: string) {
  await db.read();
  db.data ||= { sales: [], users: [] };
  db.data.sales = db.data.sales.filter(
    (s) => !(s.datetime === datetime && s.customer === customer)
  );
  await db.write();
  return true;
}

// -------------------
// IPC Handlers
// -------------------
ipcMain.handle("saveSales", (_e, sales: Sale[]) => saveSales(sales));
ipcMain.handle("getSales", () => getSales());
ipcMain.handle("deleteSale", (_e, sale: Sale) =>
  deleteSale(sale.datetime, sale.customer)
);

// -------------------
// User Authentication
// -------------------
ipcMain.handle("registerUser", async (_e, email: string, password: string) => {
  await db.read();
  db.data ||= { sales: [], users: [] };
  db.data.users ||= [];

  if (db.data.users.some((u) => u.email === email))
    return { success: false, message: "User already exists" };

  db.data.users.push({ email, password });
  await db.write();
  return { success: true };
});

ipcMain.handle("loginUser", async (_e, email: string, password: string) => {
  await db.read();
  db.data ||= { sales: [], users: [] };
  db.data.users ||= [];

  const user = db.data.users.find(
    (u) => u.email === email && u.password === password
  );
  return user
    ? { success: true }
    : { success: false, message: "Invalid email or password" };
});