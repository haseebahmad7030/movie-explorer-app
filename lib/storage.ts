import AsyncStorage from "@react-native-async-storage/async-storage";

const FAVORITES_KEY = "favorites";

export type FavoriteMovie = {
  id: number;
  title: string;
  poster_path: string | null;
  vote_average: number;
  release_date?: string;
};

export async function getFavorites(): Promise<FavoriteMovie[]> {
  try {
    const raw = await AsyncStorage.getItem(FAVORITES_KEY);
    if (!raw) return [];
    const parsed: FavoriteMovie[] = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.warn("Failed to read favorites", e);
    return [];
  }
}

export async function saveFavorites(favorites: FavoriteMovie[]) {
  try {
    await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  } catch (e) {
    console.warn("Failed to save favorites", e);
  }
}

export async function addFavorite(movie: FavoriteMovie) {
  const current = await getFavorites();
  const exists = current.some((m) => m.id === movie.id);
  if (exists) return;
  await saveFavorites([movie, ...current]);
}

export async function removeFavorite(movieId: number) {
  const current = await getFavorites();
  const next = current.filter((m) => m.id !== movieId);
  await saveFavorites(next);
}

export async function isFavorite(movieId: number): Promise<boolean> {
  const current = await getFavorites();
  return current.some((m) => m.id === movieId);
}


