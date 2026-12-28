// Todo lo que se guarda en el navegador de quien visita la página:
// guardadas e ideas en localStorage; plantillas del estudio (con sus archivos) en IndexedDB.
import { PLANTILLAS } from './datos.js';

const leer = (clave) => { try { return JSON.parse(localStorage.getItem(clave)) || []; } catch { return []; } };
const alternarEn = (clave, valor) => {
  const lista = leer(clave);
  const nueva = lista.includes(valor) ? lista.filter((v) => v !== valor) : [...lista, valor];
  try { localStorage.setItem(clave, JSON.stringify(nueva)); } catch { return lista; }
  return nueva;
};

export const guardadas = () => leer('bh-guardadas');
export const alternarGuardada = (slug) => alternarEn('bh-guardadas', slug);
export const ideasEnCola = () => leer('bh-ideas');
export const alternarIdea = (id) => alternarEn('bh-ideas', id);

function base() {
  return new Promise((ok, mal) => {
    const r = indexedDB.open('blue-hour', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('plantillas', { keyPath: 'slug' });
    r.onsuccess = () => ok(r.result);
    r.onerror = () => mal(r.error);
  });
}

async function operar(modo, accion) {
  const db = await base();
  try {
    return await new Promise((ok, mal) => {
      const t = db.transaction('plantillas', modo);
      const r = accion(t.objectStore('plantillas'));
      t.oncomplete = () => ok(r.result);
      t.onerror = t.onabort = () => mal(t.error);
    });
  } finally { db.close(); }
}

export const guardarPropia = (p) => operar('readwrite', (s) => s.put({ ...p, propia: true }));
export const borrarPropia = (slug) => operar('readwrite', (s) => s.delete(slug));

// Une el catálogo (y lo pendiente, si el estudio lo pide) con lo creado en el estudio; una propia con el mismo slug sustituye a la original
export async function todas({ borradores = false, extra = [] } = {}) {
  let propias = [];
  try { propias = await operar('readonly', (s) => s.getAll()); } catch { /* sin IndexedDB se ve el catálogo base */ }
  const mapa = new Map([...PLANTILLAS, ...extra].map((p) => [p.slug, p]));
  propias.forEach((p) => mapa.set(p.slug, p));
  return [...mapa.values()].filter((p) => borradores || p.estado !== 'borrador');
}

export const esOriginal = (slug) => PLANTILLAS.some((p) => p.slug === slug);
