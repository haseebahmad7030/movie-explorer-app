import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Image } from "expo-image";
import { WebView } from "react-native-webview";
import {
  Heart,
  ArrowLeft,
  Star,
  Calendar,
  Clock,
  Film,
} from "lucide-react-native";
import { StatusBar } from "expo-status-bar";
import * as Haptics from "expo-haptics";
import { fetchMovieDetails, tmdbImageUrl, type TmdbMovieDetails } from "../../lib/tmdb";
import { addFavorite, removeFavorite, isFavorite as storageIsFavorite } from "../../lib/storage";

const MovieDetailsScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [isFavorite, setIsFavorite] = useState(false);
  const [movie, setMovie] = useState<TmdbMovieDetails | null>(null);

  useEffect(() => {
    const load = async () => {
      if (!id) return;
      try {
        const data = await fetchMovieDetails(id);
        setMovie(data);
        const fav = await storageIsFavorite(Number(id));
        setIsFavorite(fav);
      } catch (e) {
        console.warn("Failed to load movie details", e);
      }
    };
    load();
  }, [id]);

  const toggleFavorite = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    try {
      if (!movie) return;
      const next = !isFavorite;
      setIsFavorite(next);
      if (next) {
        await addFavorite({
          id: movie.id,
          title: movie.title ?? (movie as any).name,
          poster_path: movie.poster_path ?? null,
          vote_average: movie.vote_average,
          release_date: movie.release_date,
        });
      } else {
        await removeFavorite(movie.id);
      }
    } catch (e) {
      console.warn("Favorite toggle failed", e);
    }
  };

  const trailerVideo = movie?.videos?.results?.find((video) => video.type === "Trailer");
  const { width } = Dimensions.get("window");

  return (
    <View className="flex-1 bg-gray-900">
      <StatusBar style="light" />

      {/* Header with back button and favorite button */}
      <View className="absolute top-12 left-0 right-0 z-10 flex-row justify-between px-4">
        <TouchableOpacity
          onPress={() => router.back()}
          className="bg-black/50 p-2 rounded-full"
        >
          <ArrowLeft size={24} color="white" />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={toggleFavorite}
          className="bg-black/50 p-2 rounded-full"
        >
          <Heart
            size={24}
            color="white"
            fill={isFavorite ? "#ef4444" : "transparent"}
          />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1">
        {/* Backdrop Image */}
        <View className="h-72 w-full">
          <Image
            source={{ uri: tmdbImageUrl(movie?.backdrop_path ?? null, "w500") ?? undefined }}
            className="w-full h-full"
            contentFit="cover"
          />
          <View className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent" />
        </View>

        {/* Movie Info */}
        <View className="-mt-16 px-4">
          <View className="flex-row">
            <Image
              source={{ uri: tmdbImageUrl(movie?.poster_path ?? null, "w300") ?? undefined }}
              className="w-28 h-40 rounded-lg"
              contentFit="cover"
            />

            <View className="ml-4 flex-1 justify-center">
              <Text className="text-white text-2xl font-bold">
                {movie?.title}
              </Text>

              <View className="flex-row items-center mt-1">
                <Star size={16} color="#eab308" />
                <Text className="text-white ml-1">
                  {movie ? movie.vote_average.toFixed(1) : "-"}/10
                </Text>
              </View>

              <View className="flex-row flex-wrap mt-2">
                {movie?.genres?.map((genre) => (
                  <View
                    key={genre.id}
                    className="bg-gray-800 rounded-full px-3 py-1 mr-2 mb-2"
                  >
                    <Text className="text-white text-xs">{genre.name}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>

          {/* Additional Info */}
          <View className="flex-row justify-start mt-4 space-x-6">
            <View className="flex-row items-center">
              <Calendar size={16} color="#9ca3af" />
              <Text className="text-gray-400 ml-1">{movie?.release_date}</Text>
            </View>

            <View className="flex-row items-center">
              <Clock size={16} color="#9ca3af" />
              <Text className="text-gray-400 ml-1">{movie?.runtime ?? "-"} min</Text>
            </View>
          </View>

          {/* Overview */}
          <View className="mt-6">
            <Text className="text-white text-lg font-semibold mb-2">
              Overview
            </Text>
            <Text className="text-gray-300 leading-6">{movie?.overview}</Text>
          </View>

          {/* Cast */}
          <View className="mt-6">
            <Text className="text-white text-lg font-semibold mb-2">Cast</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              className="-mx-4"
            >
              {movie?.credits?.cast?.map((person) => (
                <View key={person.id} className="px-2 items-center w-20">
                  <Image
                    source={{ uri: tmdbImageUrl(person.profile_path ?? null, "w200") ?? undefined }}
                    className="w-16 h-16 rounded-full bg-gray-800"
                    contentFit="cover"
                  />
                  <Text
                    className="text-white text-xs mt-1 text-center"
                    numberOfLines={1}
                  >
                    {person.name}
                  </Text>
                  <Text
                    className="text-gray-400 text-xs text-center"
                    numberOfLines={1}
                  >
                    {person.character}
                  </Text>
                </View>
              ))}
            </ScrollView>
          </View>

          {/* Trailer */}
          {trailerVideo && (
            <View className="mt-6 mb-8">
              <Text className="text-white text-lg font-semibold mb-2">
                Trailer
              </Text>
              <View className="w-full h-56 rounded-lg overflow-hidden">
                <WebView
                  source={{
                    uri: `https://www.youtube.com/embed/${trailerVideo.key}`,
                  }}
                  style={{ width: width - 32, height: 200 }}
                />
              </View>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

export default MovieDetailsScreen;
