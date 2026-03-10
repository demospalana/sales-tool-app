"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
electron_1.contextBridge.exposeInMainWorld("api", {
    getSales: () => electron_1.ipcRenderer.invoke("getSales"),
    saveSales: (sales) => electron_1.ipcRenderer.invoke("saveSales", sales),
    deleteSale: (sale) => electron_1.ipcRenderer.invoke("deleteSale", sale),
});
