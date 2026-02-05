import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("api", {
  sayHello: () => "Hello from Electron 👋",
  getEntries: () => ipcRenderer.invoke("jit:getEntries"),
  addEntry: (message) => ipcRenderer.invoke("jit:addEntry", message),
  getConfig: () => ipcRenderer.invoke("jit:getConfig"),
  setConfig: (config) => ipcRenderer.invoke("jit:setConfig", config),
  getStorageInfo: () => ipcRenderer.invoke("jit:getStorageInfo")
});
