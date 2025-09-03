// Lightweight TMDB client utilities
// Access env via globalThis to avoid Node types
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const TMDB_API_KEY = (globalThis as any)?.process?.env?.EXPO_PUBLIC_TMDB_API_KEY as string | undefined;

if (!TMDB_API_KEY) {
  // Provide a clear runtime error to surface missing env var early
  console.warn(
    "[TMDB] Missing EXPO_PUBLIC_TMDB_API_KEY. Add it to your .env and restart the dev server."
  );
}

const TMDB_BASE_URL = "https://api.themoviedb.org/3";

export type TmdbMovie = {
  id: number;
  title: string;
  name?: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  release_date?: string;
  first_air_date?: string;
  overview?: string;
};

export type TmdbMovieDetails = TmdbMovie & {
  runtime?: number;
  genres?: { id: number; name: string }[];
  videos?: { results: { id: string; key: string; name: string; type: string }[] };
  credits?: { cast: { id: number; name: string; character?: string; profile_path: string | null }[] };
};

async function tmdbFetch<T>(path: string, params: Record<string, string | number | boolean> = {}): Promise<T> {
  const url = new URL(`${TMDB_BASE_URL}${path}`);
  url.searchParams.set("api_key", TMDB_API_KEY ?? "");
  (Object.entries(params) as [string, string | number | boolean][]).forEach(
    ([key, value]) => url.searchParams.set(key, String(value)),
  );

  const response = await fetch(url.toString());
  if (!response.ok) {
    const text = await response.text();
    throw new Error(`TMDB request failed ${response.status}: ${text}`);
  }
  return response.json() as Promise<T>;
}

export async function fetchTrendingMovies(page: number = 1) {
  return tmdbFetch<{ results: TmdbMovie[] }>("/trending/movie/day", { page });
}

export async function fetchPopularMovies(page: number = 1) {
  return tmdbFetch<{ results: TmdbMovie[] }>("/movie/popular", { page });
}

export async function fetchUpcomingMovies(page: number = 1) {
  return tmdbFetch<{ results: TmdbMovie[] }>("/movie/upcoming", { page });
}

export async function searchMovies(query: string, page: number = 1) {
  return tmdbFetch<{ results: TmdbMovie[] }>("/search/movie", { query, page, include_adult: false });
}

export async function fetchMovieDetails(movieId: string | number) {
  return tmdbFetch<TmdbMovieDetails>(`/movie/${movieId}`, { append_to_response: "videos,credits" });
}

export const tmdbImageUrl = (path: string | null, size: "w200" | "w300" | "w500" | "original" = "w300") => {
  if (!path) return null;
  if (path.startsWith("http")) return path;
  return `https://image.tmdb.org/t/p/${size}${path}`;
};


