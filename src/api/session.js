// src/utils/session.js
const KEY = "rx_session";


export const saveSession = (obj) => {
localStorage.setItem(KEY, JSON.stringify(obj));
};


export const getSession = () => {
const raw = localStorage.getItem(KEY);
try { return raw ? JSON.parse(raw) : null; } catch { return null; }
};


export const clearSession = () => localStorage.removeItem(KEY);