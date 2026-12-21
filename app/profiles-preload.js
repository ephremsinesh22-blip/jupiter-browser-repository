const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("jupiterProfiles", Object.freeze({
    list: () => ipcRenderer.invoke("profiles-list"),
    create: (name, password) => ipcRenderer.invoke("profiles-create", name, password),
    unlock: (id, password) => ipcRenderer.invoke("profiles-unlock", id, password)
}));
