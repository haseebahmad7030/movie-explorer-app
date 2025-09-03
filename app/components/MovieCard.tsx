import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { Star } from "lucide-react-native";
import { useRouter } from "expo-router";

interface MovieCardProps {
  id: number;
  title: string;
  posterPath: string;
  rating: number;
  onPress?: () => void;
}

const MovieCard = ({
  id = 1,
  title = "Movie Title",
  posterPath = "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=300&q=80",
  rating = 7.5,
  onPress,
}: MovieCardProps) => {
  const router = useRouter();

  const handlePress = () => {
    if (onPress) {
      onPress();
    } else {
      router.push({ pathname: "/movie/[id]", params: { id: String(id) } });
    }
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      className="w-[150px] h-[250px] bg-white dark:bg-gray-800 rounded-lg overflow-hidden mr-3 shadow-md"
    >
      <View className="relative w-full h-[200px]">
        <Image
          source={
            posterPath && posterPath.length > 0
              ? {
                  uri: posterPath.startsWith("http")
                    ? posterPath
                    : `https://image.tmdb.org/t/p/w300${posterPath}`,
                }
              : require("../../assets/images/movie-explorer-app-icon.png")
          }
          className="w-full h-full"
          contentFit="cover"
          transition={200}
          placeholder={require("../../assets/images/splash-icon.png")}
          cachePolicy="memory-disk"
        />
      </View>
      <View className="p-2">
        <Text
          numberOfLines={1}
          className="text-sm font-semibold text-gray-800 dark:text-gray-100"
        >
          {title}
        </Text>
        <View className="flex-row items-center mt-1">
          <Star size={14} color="#FFD700" fill="#FFD700" />
          <Text className="ml-1 text-xs text-gray-600 dark:text-gray-300">
            {rating.toFixed(1)}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default MovieCard;
