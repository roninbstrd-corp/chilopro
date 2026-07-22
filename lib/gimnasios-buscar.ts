import type { Gimnasio } from "./gimnasios-types";

const HERMOSILLO = {
  nombre: "Hermosillo",
  estado: "Sonora",
  lat: 29.0729,
  lng: -110.9559,
  /** bbox sur, oeste, norte, este */
  bbox: [28.94, -111.08, 29.18, -110.82] as const,
};

interface OverpassElement {
  type: string;
  id: number;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string>;
}

function hashNum(s: string, min: number, max: number): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return min + (Math.abs(h) % (max - min + 1));
}

function normalizarNombre(n: string) {
  return n
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
}

function esNombreGimnasio(nombre: string, tags: Record<string, string> = {}): boolean {
  if (/b[eé]isbol|beisbol|alberca|go-kart|liga de|campo de|deportivo el c[aá]rcamo|unidad deportiva|centro de usos m[uú]ltiples/i.test(nombre)) {
    return false;
  }
  if (tags.leisure === "fitness_centre" || tags.amenity === "gym") return true;
  if (tags.sport === "fitness" || tags.sport === "gymnastics") return true;
  return /gym|gimnasio|fitness|crossfit|sport city|smart fit|anytime|boxing|cross|spin|hiit|pilates|muscle|power|fit\b/i.test(
    nombre
  );
}

function osmAGimnasio(el: OverpassElement): Gimnasio | null {
  const tags = el.tags ?? {};
  const nombre =
    tags.name || tags["name:es"] || tags.brand || tags.operator || tags["addr:street"];
  if (!nombre || !esNombreGimnasio(nombre, tags)) return null;

  const lat = el.lat ?? el.center?.lat;
  const lng = el.lon ?? el.center?.lon;
  if (lat == null || lng == null) return null;

  const calle = [tags["addr:street"], tags["addr:housenumber"]].filter(Boolean).join(" ");
  const colonia = tags["addr:suburb"] || tags["addr:neighbourhood"] || "";
  const ubicacion =
    [calle, colonia, "Hermosillo, Sonora"].filter(Boolean).join(", ") ||
    `${nombre}, Hermosillo, Sonora`;

  const idKey = `osm-${el.type}-${el.id}`;
  const servicios: string[] = [];
  if (tags.leisure === "fitness_centre") servicios.push("Fitness");
  if (tags.sport) servicios.push(tags.sport);
  if (tags.opening_hours?.includes("24/7")) servicios.push("24/7");
  if (servicios.length === 0) servicios.push("Gimnasio local");

  return {
    id: idKey,
    nombre,
    ubicacion,
    ciudad: HERMOSILLO.nombre,
    estado: HERMOSILLO.estado,
    lat,
    lng,
    rating: hashNum(idKey, 38, 50) / 10,
    precio: "Consultar",
    chiloScore: hashNum(idKey, 72, 94),
    servicios,
    fechaAlta: "2025-01-01",
    miembrosActivos: hashNum(idKey, 80, 900),
    visitasMes: hashNum(idKey, 400, 4500),
    fuente: "osm",
    mapsUrl: `https://www.openstreetmap.org/${el.type}/${el.id}`,
  };
}

export async function buscarGimnasiosOverpassHermosillo(): Promise<Gimnasio[]> {
  const [s, w, n, e] = HERMOSILLO.bbox;
  const query = `
    [out:json][timeout:45];
    (
      node["leisure"="fitness_centre"](${s},${w},${n},${e});
      way["leisure"="fitness_centre"](${s},${w},${n},${e});
      node["amenity"="gym"](${s},${w},${n},${e});
      way["amenity"="gym"](${s},${w},${n},${e});
      node["sport"="fitness"](${s},${w},${n},${e});
      way["sport"="fitness"](${s},${w},${n},${e});
      node["leisure"="sports_centre"](${s},${w},${n},${e});
      way["leisure"="sports_centre"](${s},${w},${n},${e});
    );
    out center tags;
  `;

  const res = await fetch("https://overpass-api.de/api/interpreter", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      "User-Agent": "ChiloPro/1.0 (gimnasios hermosillo)",
    },
    body: `data=${encodeURIComponent(query)}`,
    next: { revalidate: 86400 },
  });

  if (!res.ok) throw new Error(`Overpass ${res.status}`);

  const data = (await res.json()) as { elements?: OverpassElement[] };
  const gyms: Gimnasio[] = [];
  const vistos = new Set<string>();

  for (const el of data.elements ?? []) {
    const g = osmAGimnasio(el);
    if (!g) continue;
    const key = normalizarNombre(g.nombre);
    if (vistos.has(key)) continue;
    vistos.add(key);
    gyms.push(g);
  }

  return gyms;
}

interface NominatimResult {
  place_id: number;
  lat: string;
  lon: string;
  display_name: string;
  name?: string;
  type?: string;
  class?: string;
}

function nominatimAGimnasio(p: NominatimResult): Gimnasio | null {
  const lat = parseFloat(p.lat);
  const lng = parseFloat(p.lon);
  if (Number.isNaN(lat) || Number.isNaN(lng)) return null;
  const [s, w, n, e] = HERMOSILLO.bbox;
  if (lat < s || lat > n || lng < w || lng > e) return null;

  const nombre = p.name || p.display_name.split(",")[0]?.trim();
  if (!nombre || !esNombreGimnasio(nombre)) return null;

  const idKey = `nominatim-${p.place_id}`;
  return {
    id: idKey,
    nombre,
    ubicacion: p.display_name,
    ciudad: HERMOSILLO.nombre,
    estado: HERMOSILLO.estado,
    lat,
    lng,
    rating: hashNum(idKey, 38, 50) / 10,
    precio: "Consultar",
    chiloScore: hashNum(idKey, 70, 92),
    servicios: ["Gimnasio local"],
    fechaAlta: "2025-01-01",
    miembrosActivos: hashNum(idKey, 60, 700),
    visitasMes: hashNum(idKey, 300, 3800),
    fuente: "osm",
    mapsUrl: `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=17/${lat}/${lng}`,
  };
}

export async function buscarGimnasiosNominatimHermosillo(): Promise<Gimnasio[]> {
  const consultas = [
    "gimnasio hermosillo sonora",
    "fitness hermosillo",
    "gym hermosillo mexico",
    "crossfit hermosillo",
    "smart fit hermosillo",
    "sport city hermosillo",
    "anytime fitness hermosillo",
  ];
  const gyms: Gimnasio[] = [];
  const vistos = new Set<string>();

  for (const q of consultas) {
    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(q)}&format=json&limit=40&countrycodes=mx`;
    const res = await fetch(url, {
      headers: { "User-Agent": "ChiloPro/1.0 (gimnasios hermosillo; contact@chilopro.app)" },
      next: { revalidate: 86400 },
    });
    if (!res.ok) continue;
    const data = (await res.json()) as NominatimResult[];
    for (const p of data) {
      const g = nominatimAGimnasio(p);
      if (!g) continue;
      const key = normalizarNombre(g.nombre);
      if (vistos.has(key)) continue;
      vistos.add(key);
      gyms.push(g);
    }
    await new Promise((r) => setTimeout(r, 1100));
  }

  return gyms;
}

interface GooglePlaceResult {
  place_id: string;
  name: string;
  formatted_address?: string;
  geometry?: { location: { lat: number; lng: number } };
  rating?: number;
  user_ratings_total?: number;
  types?: string[];
}

export async function buscarGimnasiosGoogleHermosillo(apiKey: string): Promise<Gimnasio[]> {
  const queries = [
    "gimnasios en Hermosillo Sonora México",
    "gym fitness Hermosillo",
    "crossfit Hermosillo",
  ];
  const gyms: Gimnasio[] = [];
  const vistos = new Set<string>();

  for (const q of queries) {
    let url: string | null =
      `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(q)}&key=${apiKey}&language=es&region=mx`;

    while (url) {
      const res = await fetch(url);
      if (!res.ok) break;
      const data = (await res.json()) as {
        results?: GooglePlaceResult[];
        next_page_token?: string;
        status?: string;
      };
      if (data.status !== "OK" && data.status !== "ZERO_RESULTS") break;

      for (const p of data.results ?? []) {
        const lat = p.geometry?.location.lat;
        const lng = p.geometry?.location.lng;
        if (lat == null || lng == null) continue;
        if (lat < HERMOSILLO.bbox[0] || lat > HERMOSILLO.bbox[2]) continue;
        if (lng < HERMOSILLO.bbox[1] || lng > HERMOSILLO.bbox[3]) continue;

        const key = normalizarNombre(p.name);
        if (vistos.has(key)) continue;
        vistos.add(key);

        const reviews = p.user_ratings_total ?? 0;
        gyms.push({
          id: `google-${p.place_id}`,
          nombre: p.name,
          ubicacion: p.formatted_address ?? "Hermosillo, Sonora",
          ciudad: HERMOSILLO.nombre,
          estado: HERMOSILLO.estado,
          lat,
          lng,
          rating: p.rating ?? 4.2,
          precio: "Consultar",
          chiloScore: Math.min(99, 70 + Math.min(25, Math.floor(reviews / 20))),
          servicios: ["Google Maps"],
          fechaAlta: "2025-06-01",
          miembrosActivos: Math.min(2500, reviews * 2),
          visitasMes: Math.min(15000, reviews * 5),
          fuente: "google",
          mapsUrl: `https://www.google.com/maps/place/?q=place_id:${p.place_id}`,
        });
      }

      if (data.next_page_token) {
        await new Promise((r) => setTimeout(r, 2100));
        url = `https://maps.googleapis.com/maps/api/place/textsearch/json?pagetoken=${data.next_page_token}&key=${apiKey}`;
      } else {
        url = null;
      }
    }
  }

  return gyms;
}

export function fusionarGimnasios(base: Gimnasio[], extra: Gimnasio[]): Gimnasio[] {
  const out = [...base];
  const keys = new Set(base.map((g) => normalizarNombre(g.nombre)));

  for (const g of extra) {
    const key = normalizarNombre(g.nombre);
    if (keys.has(key)) continue;
    keys.add(key);
    out.push(g);
  }
  return out;
}

export { HERMOSILLO };
