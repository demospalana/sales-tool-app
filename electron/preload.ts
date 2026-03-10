import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("api", {
  getSales: () => ipcRenderer.invoke("getSales"),
  saveSales: (sales: any) => ipcRenderer.invoke("saveSales", sales),
  deleteSale: (sale: any) => ipcRenderer.invoke("deleteSale", sale),
  registerUser: (email: string, password: string) => ipcRenderer.invoke("registerUser", email, password),
  loginUser: (email: string, password: string) => ipcRenderer.invoke("loginUser", email, password),
});