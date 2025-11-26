import { defaultFallbackError } from "@/src/api/apiHandler/defaultFallBack";
import { useApiHandler } from "@/src/api/apiHandler/useApiHandler";
import { Api } from "@/src/api/apiProvider/api.Ky";
import { globalInterceptors } from "@/src/api/interceptors/globalInterceptor";
import React, { useEffect, useRef, useState } from "react";
import { FlatList, useWindowDimensions } from "react-native";
import { Movie, MovieResponse } from "../../api/movieResponsetypes";
import Separator from "../Separator/Separator";
import EmptyList from "./EmptyList";
import RenderFooter from "./RenderFooter";
import RenderItem from "./RenderItem";

type Props = {
  query: string;
};

const API_URL = "api/Movie/search";
const LIMIT = 10;

function SearchListView({ query }: Props) {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [hasMore, setHasMore] = useState(false);
  const [movieNotFound, setMovieNotFound] = useState(false);
  const { width } = useWindowDimensions();
  const prevQueryRef = useRef("");

  const { isLoading, onSuccess } = useApiHandler({
    interceptors: globalInterceptors,
    fallbackFN: defaultFallbackError,
    apiFN: async () => {
      return await Api(API_URL, {
        searchParams: {
          q: query,
          skip: movies.length,
          limit: LIMIT,
        },
      }).json<MovieResponse>();
    },
  });

  const fetchMovies = (query: string) => {
    if (!query) return;

    onSuccess((movieResponse) => {
      if (query !== prevQueryRef.current) return;

      setMovies(movieResponse.data);
      setHasMore(movieResponse.hasMore);

      if (movieResponse.data.length == 0) setMovieNotFound(true);
    });
  };

  const handleLoadMore = () => {
    if (!isLoading && hasMore && query != "") {
      onSuccess((movieResponse) => {
        setMovies((prevMovies) => [...prevMovies, ...movieResponse.data]);
        setHasMore(movieResponse.hasMore);
      });
    }
  };

  useEffect(() => {
    prevQueryRef.current = query;

    if (movieNotFound) setMovieNotFound(false);
    setMovies([]);

    if (query.length === 0) return;
    //

    const timeout = setTimeout(() => {
      fetchMovies(query);
    }, 1000);

    return () => clearTimeout(timeout);
  }, [query]);

  const shouldRender = !isLoading && movieNotFound;

  return (
    <FlatList
      data={movies}
      keyExtractor={(item) => item.movieId}
      renderItem={({ item }) => <RenderItem item={item} width={width} />}
      onEndReached={handleLoadMore}
      onEndReachedThreshold={0.3}
      ListFooterComponent={RenderFooter(isLoading)}
      ListEmptyComponent={EmptyList(shouldRender)}
      ItemSeparatorComponent={Separator}
    />
  );
}

export default SearchListView;
