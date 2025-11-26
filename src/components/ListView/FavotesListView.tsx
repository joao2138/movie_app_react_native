import { useApiHandler } from "@/src/api/apiHandler/useApiHandler";
import { Api } from "@/src/api/apiProvider/api.Ky";
import { useIsFocused } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import { FlatList, useWindowDimensions } from "react-native";
import { Movie, MovieResponse } from "../../api/movieResponsetypes";
import Separator from "../Separator/Separator";
import EmptyList from "./EmptyList";
import RenderFooter from "./RenderFooter";
import RenderItem from "./RenderItem";

const LIMIT = 10;

function FavoriteListView() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [hasMore, setHasMore] = useState(false);
  const isFocused = useIsFocused();
  const [emptyList, setEmptyList] = useState(false);

  const { isLoading, onSuccess } = useApiHandler({
    apiFN: async () =>
      await Api(
        `api/Movie/favorites?skip=${movies.length}&limit=${LIMIT}`
      ).json<MovieResponse>(),
  });

  const { width } = useWindowDimensions();

  useEffect(() => {
    if (isFocused) {
      fetchMovies();
    } else {
      setMovies([]);
    }
  }, [isFocused]);

  const fetchMovies = async () => {
    if (isLoading) return;
    await onSuccess((movieResponse) => {
      if (isLoading) return;

      setMovies(movieResponse.data);
      setEmptyList(movieResponse.data.length == 0);
      setHasMore(movieResponse.hasMore);
    });
  };

  const handleLoadMore = () => {
    if (!isLoading && hasMore) {
      onSuccess((movieResponse) => {
        setMovies((prevMovies) => [...prevMovies, ...movieResponse.data]);
        setHasMore(movieResponse.hasMore);
      });
    }
  };

  const renderEmpyComponent = !isLoading && emptyList && movies.length == 0;
  const message = "Nenhum favorito adicionado";

  return (
    <FlatList
      data={movies}
      keyExtractor={(item) => item.movieId}
      renderItem={({ item }) => <RenderItem item={item} width={width} />}
      onEndReached={handleLoadMore}
      onEndReachedThreshold={0.3}
      ListFooterComponent={RenderFooter(isLoading)}
      ListEmptyComponent={EmptyList(renderEmpyComponent, message)}
      ItemSeparatorComponent={Separator}
    />
  );
}

export default FavoriteListView;
