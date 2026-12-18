import {route} from './scene.js';

const key = 'silent-night.backend';
export const defaultServer = new URL('.', location.href).href.replace(/\/$/, '');
export let server = localStorage.getItem(key) || defaultServer;

export function normalizeServer(value) {
  let address = value.trim();
  if (!address) return defaultServer;
  if (!address.includes('://')) {
    const local = /^(localhost|127\.0\.0\.1|\[::1\])(:|\/|$)|:8080(\/|$)/i.test(address);
    address = (local ? 'http://' : 'https://') + address;
  }
  const url = new URL(address);
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.search || url.hash) {
    throw new Error('Bitte gib eine HTTP- oder HTTPS-Adresse ohne Zugangsdaten oder Suchparameter ein.');
  }
  return url.origin + url.pathname.replace(/\/+$/, '').replace(/\/api\/spiel$/, '');
}

export async function loadGame(path, base = server, signal) {
  const relay = new URL(base).origin !== location.origin;
  if (relay && !['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) {
    throw new Error('Öffne das Spiel über localhost, um einen anderen Spielserver zu wählen.');
  }
  const command = path.split('/').pop() || 'stand';
  const url = relay ? defaultServer + '/api/gast/' + command : base + '/api/spiel' + path;
  const response = await fetch(url, {
    method: relay || path ? 'POST' : 'GET',
    headers: relay ? {'X-Spielserver': base} : {},
    credentials: 'same-origin',
    cache: 'no-store',
    redirect: 'error',
    signal: signal || AbortSignal.timeout(8000)
  });
  if (response.status === 502) throw new Error('Kein Spielserver erreichbar. Prüfe Adresse und Port.');
  if (!response.ok) throw new Error('HTTP ' + response.status);
  const data = await response.json();
  if (!route.includes(data?.spiel?.ort) || !route.includes(data.ziel) ||
      !Array.isArray(data.grenzen) || data.grenzen.length !== route.length ||
      !data.grenzen.every(Number.isInteger)) {
    throw new Error('Der Server liefert keinen gültigen Spielstand.');
  }
  return data;
}

export function selectServer(base) {
  if (base === defaultServer) localStorage.removeItem(key);
  else localStorage.setItem(key, base);
  server = base;
}
