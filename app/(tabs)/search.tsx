import { useEffect, useMemo, useRef, useState } from "react";
import { View, Text, TextInput, FlatList, ActivityIndicator, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Stack, useRouter } from "expo-router";
import { Search as SearchIcon, X } from "lucide-react-native";
import MovieCard from "../components/MovieCard";
import { searchMovies, type TmdbMovie } from "../../lib/tmdb";

type Movie = TmdbMovie;

export default function SearchScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [movies, setMovies] = useState<Movie[]>([]);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleSearch = (text: string) => {
    setSearchQuery(text);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (text.length < 2) {
      setMovies([]);
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    debounceRef.current = setTimeout(async () => {
      try {
        const res = await searchMovies(text, 1);
        setMovies(res.results);
      } catch (e) {
        console.warn("Search failed", e);
      } finally {
        setIsLoading(false);
      }
    }, 350);
  };

  const clearSearch = () => {
    setSearchQuery("");
    handleSearch("");
  };

  const handleMoviePress = (movieId: number) => {
    router.push(`/movie/${movieId}`);
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-100 dark:bg-gray-900" edges={["top"]}>
      <StatusBar style="auto" />
      <Stack.Screen
        options={{
          title: "Search Movies",
          headerShadowVisible: false,
          headerStyle: { backgroundColor: "#f3f4f6" },
          headerTitleStyle: { fontWeight: "bold" },
        }}
      />

      <View className="px-4 py-3 bg-gray-100 dark:bg-gray-900">
        <View className="flex-row items-center bg-white dark:bg-gray-800 rounded-full px-4 py-2">
          <SearchIcon size={20} color="#9ca3af" />
          <TextInput
            className="flex-1 ml-2 text-base text-gray-900 dark:text-white"
            placeholder="Search for movies..."
            placeholderTextColor="#9ca3af"
            value={searchQuery}
            onChangeText={handleSearch}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={clearSearch}>
              <X size={20} color="#9ca3af" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {isLoading && (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#6366f1" />
          <Text className="mt-2 text-gray-600 dark:text-gray-400">Searching...</Text>
        </View>
      )}

      {!isLoading && (
        <FlatList
          data={movies}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          contentContainerStyle={{ padding: 8 }}
          ListEmptyComponent={
            searchQuery.length > 0 ? (
              <View className="flex-1 justify-center items-center py-20">
                <Text className="text-lg text-gray-600 dark:text-gray-400">No movies found</Text>
                <Text className="text-sm text-gray-500 dark:text-gray-500 mt-1">Try a different search term</Text>
              </View>
            ) : null
          }
          renderItem={({ item }) => (
            <View className="flex-1 p-2">
              <TouchableOpacity onPress={() => handleMoviePress(item.id)}>
                <MovieCard
                  id={item.id}
                  title={item.title}
                  posterPath={item.poster_path ?? ""}
                  rating={item.vote_average}
                />
              </TouchableOpacity>
            </View>
          )}
        />
      )}

      {!isLoading && searchQuery.length === 0 && (
        <View className="px-4 py-6">
          <Text className="text-lg font-bold mb-4 text-gray-800 dark:text-gray-200">Popular Searches</Text>
          {["Action", "Comedy", "Drama", "Science Fiction", "Horror"].map((genre, index) => (
            <TouchableOpacity key={index} className="py-3 border-b border-gray-200 dark:border-gray-800" onPress={() => handleSearch(genre)}>
              <Text className="text-gray-700 dark:text-gray-300">{genre}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </SafeAreaView>
  );
}


