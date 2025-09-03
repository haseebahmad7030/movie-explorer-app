import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { default as MovieCard } from "./MovieCard";

interface Movie {
  id: number;
  title: string;
  poster_path: string | null;
  vote_average: number;
  release_date?: string;
}

interface MovieSectionProps {
  title: string;
  movies?: Movie[];
  onMoviePress?: (movieId: number) => void;
}

const MovieSection = ({
  title = "Movie Section",
  movies = [
    {
      id: 1,
      title: "Dune: Part Two",
      poster_path: "/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg",
      vote_average: 8.5,
      release_date: "2024-03-01",
    },
    {
      id: 2,
      title: "Deadpool & Wolverine",
      poster_path: "/4m1Au3YkjqsxF8iwQy0fPYSxE0h.jpg",
      vote_average: 7.8,
      release_date: "2024-07-26",
    },
    {
      id: 3,
      title: "Godzilla x Kong",
      poster_path: "/qVKirUdmoex8SdfUk8WDDWwrcCh.jpg",
      vote_average: 7.1,
      release_date: "2024-04-12",
    },
    {
      id: 4,
      title: "The Fall Guy",
      poster_path: "/95VlSEfLMqeX36UVcHJuNFmx7re.jpg",
      vote_average: 7.3,
      release_date: "2024-05-03",
    },
  ],
  onMoviePress = () => {},
}: MovieSectionProps) => {
  return (
    <View style={styles.container} className="bg-white dark:bg-gray-900 py-4">
      <Text
        style={styles.sectionTitle}
        className="text-xl font-bold px-4 mb-2 text-gray-900 dark:text-white"
      >
        {title}
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        className="px-2"
      >
        {movies.map((movie) => (
          <View key={movie.id} style={styles.cardContainer}>
            <MovieCard
              id={movie.id}
              title={movie.title}
              posterPath={movie.poster_path ?? ""}
              rating={movie.vote_average}
              onPress={onMoviePress ? () => onMoviePress(movie.id) : undefined}
            />
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontWeight: "bold",
  },
  scrollContent: {
    paddingVertical: 8,
  },
  cardContainer: {
    marginHorizontal: 6,
  },
});

export default MovieSection;
