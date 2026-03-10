"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
const path_1 = __importDefault(require("path"));
const lowdb_1 = require("lowdb");
const node_1 = require("lowdb/node");
// --- Setup LowDB ---
const dbPath = path_1.default.join(electron_1.app.getPath("userData"), "db.json");
const adapter = new node_1.JSONFile(dbPath);
const db = new lowdb_1.Low(adapter, { sales: [] });
// --- Create BrowserWindow ---
function createWindow() {
    const win = new electron_1.BrowserWindow({
        width: 1200,
        height: 800,
        webPreferences: {
            preload: path_1.default.join(__dirname, "preload.js"),
            contextIsolation: true,
        },
    });
    win.loadURL("http://localhost:3000"); // Adjust if using production build
}
electron_1.app.whenReady().then(createWindow);
// --- Helper Functions ---
async function saveSales(newSales) {
    await db.read();
    // Ensure DB exists
    if (!db.data)
        db.data = { sales: [] };
    if (!db.data.sales)
        db.data.sales = [];
    // Add only unique sales
    newSales.forEach((sale) => {
        const exists = db.data.sales.some((s) => s.datetime === sale.datetime &&
            s.customer === sale.customer &&
            s.qty === sale.qty &&
            s.amount === sale.amount);
        if (!exists)
            db.data.sales.push(sale);
    });
    await db.write();
    return true;
}
async function getSales() {
    await db.read();
    if (!db.data)
        db.data = { sales: [] };
    if (!db.data.sales)
        db.data.sales = [];
    return db.data.sales;
}
async function deleteSale(datetime, customer) {
    await db.read();
    if (!db.data || !db.data.sales)
        return false;
    db.data.sales = db.data.sales.filter((s) => !(s.datetime === datetime && s.customer === customer));
    await db.write();
    return true;
}
// --- Electron IPC Handlers ---
electron_1.ipcMain.handle("saveSales", (_event, sales) => saveSales(sales));
electron_1.ipcMain.handle("getSales", () => getSales());
electron_1.ipcMain.handle("deleteSale", (_event, sale) => deleteSale(sale.datetime, sale.customer));
