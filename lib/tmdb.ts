/**
 * Server-only TMDB API client.
 *
 * Import this only from Server Components, Route Handlers, or other
 * server-side code — NEVER from a "use client" component. The API key
 * must never end up in the browser bundle.
 */
const TMDB_API_BASE = "https://api.themoviedb.org/3";

// TMDB's image CDN base. A "real" app fetches this (and the available
// sizes) once from GET /configuration, since it can theoretically change —
// hardcoded here to keep the skeleton simple. Fine to leave hardcoded.
const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p";

// ---------------------------------------------------------------------------
// Types — only the fields we actually use, NOT TMDB's full response shape.
// A real TMDB movie object has 20+ fields; typing only what you read keeps
// this honest, and TypeScript will yell at you the moment you try to use
// a field you haven't typed yet — which is exactly when you should add it.
// ---------------------------------------------------------------------------

export interface TMDBMovie {
    id: number;
    title: string;
    release_date: string;
    poster_path: string | null;
    backdrop_path: string | null;
    overview: string;
    vote_average: number;
    // TODO: add fields as screens need them (genre_ids, runtime, ...)
}

export interface TMDBTvShow {
    id: number;
    name: string;
    first_air_date: string;
    poster_path: string | null;
    backdrop_path: string | null;
    overview: string;
    vote_average: number;
    // TODO: same as above (number_of_seasons, status, ...)
}

export interface TMDBSeasonDetails {
    id: number;
    name: string;
    air_date: string;
    episodes: TMDBEpisode[];
    overview: string;
    poster_path: string | null;
    season_number: number;
    vote_average: number;
}

export interface TMDBEpisode {
    id: number;
    name: string;
    air_date: string;
    episode_number: number;
    episode_type: string;
    overview: string;
    runtime: number;
    season_number: number;
    vote_average: number;
}

// TMDB's /search/multi returns movies, TV shows AND people in one array,
// distinguished by `media_type`. A discriminated union lets TypeScript
// narrow the type for you once you check `result.media_type` in an if/switch —
// look up "TypeScript discriminated unions" if that's new, it's worth understanding.
export type TMDBSearchResult =
    | ({ media_type: "movie" } & TMDBMovie)
    | ({ media_type: "tv" } & TMDBTvShow)
    | { media_type: "person"; id: number; name: string; profile_path: string | null };

interface TMDBPaginatedResponse<T> {
    page: number;
    results: T[];
    total_pages: number;
    total_results: number;
}


export class TMDBError extends Error {
    status: number;
    constructor(status: number, path: string) {
        super(`TMDB request failed: ${status} ${path}`);
        this.name = "TMDBError";
        this.status = status;
    }
}

// ---------------------------------------------------------------------------
// Core fetch helper — every function below should go through this instead
// of calling fetch() directly. Centralizing it means auth, caching and
// error handling live in exactly one place instead of being copy-pasted
// into every function you add later.
// ---------------------------------------------------------------------------

async function tmdbFetch<T>(
    path: string,
    params: Record<string, string | number | undefined> = {},
    cacheLifetime: number,
): Promise<T> {
    const apiKey = process.env.TMDB_API_KEY;
    if (!apiKey) {
        throw new Error("No API key provided");
    }

    const urlParams = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
        if (value !== undefined) urlParams.append(key, String(value));
    }

    const url = `${TMDB_API_BASE}${path}?${urlParams}`;

    const res = await fetch(url, {
        headers: { Authorization: `Bearer ${apiKey}` },
        next: { revalidate: cacheLifetime}
    })

    if (!res.ok) {
        throw new TMDBError(res.status, url);
    }

    return await res.json() as T;
}

// ---------------------------------------------------------------------------
// Public API — one function per TMDB endpoint you actually need *right now*.
// Resist wrapping the whole TMDB API "just in case" — add a function when a
// screen needs it, not before. Each links to the relevant TMDB doc page.
// ---------------------------------------------------------------------------

/**
 * GET /search/multi — powers the search page / search bar.
 * https://developer.themoviedb.org/reference/search-multi
 */
export async function searchMulti(query: string): Promise<TMDBSearchResult[]> {
    // TODO: call tmdbFetch("/search/multi", { query }) and return `.results`
    return (await tmdbFetch<TMDBPaginatedResponse<TMDBSearchResult>>("/search/multi", {query}, 60*10)).results;
}

/**
 * GET /movie/{id} — the movie detail page.
 * https://developer.themoviedb.org/reference/movie-details
 */
export async function getMovieDetails(id: number): Promise<TMDBMovie> {
    return tmdbFetch<TMDBMovie>(`/movie/${id}`, {}, 60 * 60 * 24);
}

/**
 * GET /tv/{id} — show-level detail page (not episodes).
 * https://developer.themoviedb.org/reference/tv-series-details
 */
export async function getTvDetails(id: number): Promise<TMDBTvShow> {
    return tmdbFetch<TMDBTvShow>(`/tv/${id}`, {}, 60 * 60 * 24);
}

/**
 * GET /tv/{id}/season/{seasonNumber} — episode list for one season.
 * You'll reach for this once you build the episode picker on the show page.
 * https://developer.themoviedb.org/reference/tv-season-details
 */
export async function getTvSeasonDetails(tvId: number, seasonNumber: number): Promise<TMDBSeasonDetails> {
    return tmdbFetch<TMDBSeasonDetails>(`/tv/${tvId}/season/${seasonNumber}`, {}, 60 * 60 * 6);
}

// ---------------------------------------------------------------------------
// Images — TMDB gives you *paths*, not full URLs ("/abc123.jpg", not a
// full https://... link). You build the URL yourself by picking a size.
// Never download and re-serve the image bytes through your own server —
// point next/image straight at TMDB's CDN.
// ---------------------------------------------------------------------------

export type TMDBImageSize = "w200" | "w342" | "w500" | "w780" | "original";

export function getImageUrl(
    path: string | null,
    size: TMDBImageSize = "w500"
): string | null {
    if (!path) return null;
    return `${TMDB_IMAGE_BASE}/${size}${path}`;
}
