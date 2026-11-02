// localStorage puede no existir o lanzar error (modo privado, iframes con cookies bloqueadas).
// Todo acceso pasa por aquí para que el sitio funcione igual sin él.

export function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function writeJSON(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // sin almacenamiento: seguimos en memoria
  }
}
