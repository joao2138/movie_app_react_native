import { useApiHandler } from "@/src/api/apiHandler/useApiHandler";
import { Api } from "@/src/api/apiProvider/api.Ky";
import Ionicons from "@expo/vector-icons/Ionicons";
import React, { useEffect, useState } from "react";
import { Pressable } from "react-native";
import { Movie } from "../../api/movieResponsetypes";

export default function FavoriteComponent({ movie }: { movie: Movie }) {
  const [favorited, setFavorited] = useState(movie.favorited);
  const [iconColor, setIconColor] = useState("black");

  const { isLoading, onSuccess } = useApiHandler({
    apiFN: async () => await Api(`api/Movie/favorites/${movie.movieId}`),
  });

  const handlePress = () => {
    if (isLoading) return;

    onSuccess((_) => {
      setFavorited(!favorited);
    });
  };

  useEffect(() => {
    if (isLoading) {
      const colors = [
        "#5e5e5eff",
        "#7c7c7cff",
        "#bbbbbbff",
        "#c3c3c3ff",
        "#bbbbbbff",
        "#7c7c7cff",
      ];

      let i = 0;
      const interval = setInterval(() => {
        setIconColor(colors[i % colors.length]);
        i++;
      }, 80);

      return () => clearInterval(interval);
    } else {
      setIconColor("black");
    }
  }, [isLoading]);

  return (
    <Pressable onPress={handlePress}>
      <Ionicons
        size={30}
        name={favorited ? "bookmarks" : "bookmarks-outline"}
        color={iconColor}
      />
    </Pressable>
  );
}
