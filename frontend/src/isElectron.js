// src/isElectron.js
// Funciona aún con contextIsolation:true
export default /Electron/i.test(navigator.userAgent);