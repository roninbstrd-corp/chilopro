import { NextResponse } from "next/server";
import { GIMNASIOS } from "@/lib/gimnasios-data";
import {
  buscarGimnasiosGoogleHermosillo,
  buscarGimnasiosNominatimHermosillo,
  buscarGimnasiosOverpassHermosillo,
  fusionarGimnasios,
} from "@/lib/gimnasios-buscar";

let cacheHermosillo: { data: ReturnType<typeof fusionarGimnasios>; ts: number } | null = null;
const CACHE_MS = 24 * 60 * 60 * 1000;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const ciudad = (searchParams.get("ciudad") || "hermosillo").toLowerCase();

  if (!ciudad.includes("hermosillo")) {
    return NextResponse.json({
      gimnasios: GIMNASIOS.filter(
        (g) =>
          g.ciudad.toLowerCase().includes(ciudad) ||
          g.estado.toLowerCase().includes(ciudad)
      ),
      total: 0,
      fuentes: ["chilopro"],
    });
  }

  try {
    if (cacheHermosillo && Date.now() - cacheHermosillo.ts < CACHE_MS) {
      return NextResponse.json({
        gimnasios: cacheHermosillo.data,
        total: cacheHermosillo.data.length,
        fuentes: ["chilopro", "osm", ...(process.env.GOOGLE_PLACES_API_KEY ? ["google"] : [])],
        cached: true,
      });
    }

    const estaticosHermosillo = GIMNASIOS.filter(
      (g) => g.ciudad.toLowerCase() === "hermosillo" || g.estado.toLowerCase() === "sonora"
    );

    let extra: Awaited<ReturnType<typeof buscarGimnasiosOverpassHermosillo>> = [];
    try {
      extra = await buscarGimnasiosOverpassHermosillo();
    } catch (e) {
      console.error("Overpass error:", e);
    }

    try {
      const nominatim = await buscarGimnasiosNominatimHermosillo();
      extra = fusionarGimnasios(extra, nominatim);
    } catch (e) {
      console.error("Nominatim error:", e);
    }

    const googleKey = process.env.GOOGLE_PLACES_API_KEY || process.env.GOOGLE_MAPS_API_KEY;
    if (googleKey) {
      try {
        const googleGyms = await buscarGimnasiosGoogleHermosillo(googleKey);
        extra = fusionarGimnasios(extra, googleGyms);
      } catch (e) {
        console.error("Google Places error:", e);
      }
    }

    const todos = fusionarGimnasios(estaticosHermosillo, extra);
    const restoMexico = GIMNASIOS.filter((g) => g.ciudad.toLowerCase() !== "hermosillo");
    const lista = fusionarGimnasios(restoMexico, todos);

    cacheHermosillo = { data: lista, ts: Date.now() };

    return NextResponse.json({
      gimnasios: lista,
      total: lista.length,
      hermosillo: todos.length,
      osm: extra.filter((g) => g.fuente === "osm").length,
      google: extra.filter((g) => g.fuente === "google").length,
      fuentes: ["chilopro", "osm", ...(googleKey ? ["google"] : [])],
      cached: false,
    });
  } catch (err) {
    console.error("buscar gimnasios:", err);
    return NextResponse.json(
      { error: "No se pudieron cargar gimnasios externos", gimnasios: GIMNASIOS },
      { status: 502 }
    );
  }
}
