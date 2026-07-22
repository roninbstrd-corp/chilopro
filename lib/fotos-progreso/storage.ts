const DB_NAME = "chilopro-fotos-v1";
const STORE = "fotos";

export type TipoFotoProgreso =
  | "semana1_inicio"
  | "antes"
  | "despues"
  | "semana5"
  | "pump"
  | "libre";

export interface FotoProgreso {
  id: string;
  userId: string;
  tipo: TipoFotoProgreso;
  dataUrl: string;
  fecha: string;
  semana: number;
}

function dbKey(userId?: string) {
  return userId || "guest";
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB no disponible"));
      return;
    }
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE)) {
        const store = db.createObjectStore(STORE, { keyPath: "id" });
        store.createIndex("userId", "userId", { unique: false });
        store.createIndex("tipo", "tipo", { unique: false });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function guardarFotoLocal(
  userId: string | undefined,
  tipo: TipoFotoProgreso,
  dataUrl: string,
  semana: number
): Promise<FotoProgreso> {
  const foto: FotoProgreso = {
    id: `${tipo}-${Date.now()}`,
    userId: dbKey(userId),
    tipo,
    dataUrl,
    fecha: new Date().toISOString(),
    semana,
  };
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).put(foto);
    tx.oncomplete = () => resolve(foto);
    tx.onerror = () => reject(tx.error);
  });
}

export async function obtenerFotos(
  userId: string | undefined,
  tipo?: TipoFotoProgreso
): Promise<FotoProgreso[]> {
  try {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, "readonly");
      const store = tx.objectStore(STORE);
      const req = store.getAll();
      req.onsuccess = () => {
        let list = (req.result as FotoProgreso[]).filter((f) => f.userId === dbKey(userId));
        if (tipo) list = list.filter((f) => f.tipo === tipo);
        list.sort((a, b) => a.fecha.localeCompare(b.fecha));
        resolve(list);
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function obtenerFotoMasAntigua(
  userId: string | undefined,
  tipo: TipoFotoProgreso
): Promise<FotoProgreso | null> {
  const fotos = await obtenerFotos(userId, tipo);
  return fotos[0] ?? null;
}

export async function obtenerFotoMasReciente(
  userId: string | undefined,
  tipo: TipoFotoProgreso
): Promise<FotoProgreso | null> {
  const fotos = await obtenerFotos(userId, tipo);
  return fotos[fotos.length - 1] ?? null;
}

export async function tieneFotoTipo(
  userId: string | undefined,
  tipo: TipoFotoProgreso
): Promise<boolean> {
  const f = await obtenerFotoMasAntigua(userId, tipo);
  return f !== null;
}
