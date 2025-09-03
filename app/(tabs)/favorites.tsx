import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Heart, Trash2 } from "lucide-react-native";
import { Image as ExpoImage } from "expo-image";
import { getFavorites, removeFavorite, type FavoriteMovie } from "../../lib/storage";

type Movie = FavoriteMovie;

function MovieCardInline({ id, title, poster_path, vote_average }: { id: number; title: string; poster_path: string | null; vote_average: number }) {
  return (
    <View className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-sm">
      <ExpoImage
        source={
          poster_path
            ? { uri: `https://image.tmdb.org/t/p/w500${poster_path}` }
            : require("../../assets/images/movie-explorer-app-icon.png")
        }
        style={{ width: "100%", height: 180 }}
        contentFit="cover"
        className="rounded-t-lg"
      />
      <View className="p-2">
        <Text className="font-semibold text-gray-900 dark:text-white" numberOfLines={1}>{title}</Text>
        <View className="flex-row items-center mt-1">
          <Text className="text-amber-500">★</Text>
          <Text className="text-xs text-gray-600 dark:text-gray-300 ml-1">{vote_average.toFixed(1)}</Text>
        </View>
      </View>
    </View>
  );
}

export default function FavoritesScreen() {
  const router = useRouter();
  const [favorites, setFavorites] = useState<Movie[]>([]);

  useEffect(() => {
    const load = async () => {
      const items = await getFavorites();
      setFavorites(items);
    };
    // Fallback for web/native: use focus event via navigation if available
    const unsubscribe = (router as any)?.addListener?.("focus", load);
    load();
    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [router]);

  const removeFromFavoritesLocal = async (id: number) => {
    await removeFavorite(id);
    const items = await getFavorites();
    setFavorites(items);
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-100 dark:bg-gray-900" edges={["top"]}>
      <View className="pt-4 pb-4 px-4  ">
        <Text className="text-2xl font-bold text-gray-900 dark:text-white">My Favorites</Text>
      </View>

      {favorites.length > 0 ? (
        <ScrollView className="flex-1 px-4 pt-4">
          <View className="flex-row flex-wrap justify-between">
            {favorites.map((movie) => (
              <View key={movie.id} className="mb-6 w-[48%] relative">
                <TouchableOpacity className="absolute top-2 right-2 z-10 bg-red-500 rounded-full p-1" onPress={() => removeFromFavoritesLocal(movie.id)}>
                  <Trash2 size={16} color="white" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => router.push({ pathname: "/movie/[id]", params: { id: String(movie.id) } })}>
                  <MovieCardInline id={movie.id} title={movie.title} poster_path={movie.poster_path} vote_average={movie.vote_average} />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </ScrollView>
      ) : (
        <View className="flex-1 justify-center items-center px-4">
          <Heart size={64} color="#d1d5db" />
          <Text className="text-xl font-semibold text-gray-500 dark:text-gray-400 mt-4">No favorites yet</Text>
          <Text className="text-center text-gray-500 dark:text-gray-400 mt-2 mb-6">Movies you add to favorites will appear here</Text>
          <TouchableOpacity className="bg-blue-500 py-3 px-6 rounded-full" onPress={() => router.push("/")}>
            <Text className="text-white font-semibold">Discover Movies</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}


