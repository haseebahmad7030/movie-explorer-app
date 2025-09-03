import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MovieSection from "../components/MovieSection";
import { useRouter } from "expo-router";
import { fetchTrendingMovies, fetchPopularMovies, fetchUpcomingMovies, type TmdbMovie } from "../../lib/tmdb";

type Movie = TmdbMovie;

export default function HomeScreen() {
  const router = useRouter();
  const [trendingMovies, setTrendingMovies] = useState<Movie[]>([]);
  const [popularMovies, setPopularMovies] = useState<Movie[]>([]);
  const [upcomingMovies, setUpcomingMovies] = useState<Movie[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        const [trendingRes, popularRes, upcomingRes] = await Promise.all([
          fetchTrendingMovies(),
          fetchPopularMovies(),
          fetchUpcomingMovies(),
        ]);
        setTrendingMovies(trendingRes.results);
        setPopularMovies(popularRes.results);
        setUpcomingMovies(upcomingRes.results);
      } catch (e) {
        console.warn("Failed to load movies", e);
      }
    };
    load();
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-gray-900" edges={["top"]}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <ScrollView className="flex-1">
        <View className="px-4 pt-4 pb-2">
          <Text className="text-3xl font-bold text-gray-900 dark:text-white">Movie Explorer</Text>
          <Text className="text-base text-gray-600 dark:text-gray-400 mt-1">Discover your next favorite movie</Text>
        </View>
        <MovieSection title="Trending" movies={trendingMovies} onMoviePress={(id) => router.push({ pathname: "/movie/[id]", params: { id: String(id) } })} />
        <MovieSection title="Popular" movies={popularMovies} onMoviePress={(id) => router.push({ pathname: "/movie/[id]", params: { id: String(id) } })} />
        <MovieSection title="Upcoming" movies={upcomingMovies} onMoviePress={(id) => router.push({ pathname: "/movie/[id]", params: { id: String(id) } })} />
        <View className="h-6" />
      </ScrollView>
    </SafeAreaView>
  );
}


