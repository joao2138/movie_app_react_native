import { Api } from "@/src/api/apiProvider/api.Ky";
import { Movie } from "@/src/api/movieResponsetypes";
import FavoriteComponent from "@/src/components/favorited/FavoriteComponent";
import FailFetch from "@/src/components/ListView/FailFetch";
import GenresContent from "@/src/components/ListView/GenresContent";
import LoadingIndicator from "@/src/components/ListView/LoadingIndicator";
import Spacer from "@/src/components/spacer/spacer";
import { formatDate } from "@/src/Date/FormatDate";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Dimensions, Image, StyleSheet, Text, View } from "react-native";

export default function Details() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [isError, setError] = useState(false);
  const [isLoading, setLoading] = useState(true);

  const width = Dimensions.get("window").width;

  const styles = getStyles(Math.min(width, 750) * 0.5);

  const fetchMovie = async () => {
    if (!isLoading) setLoading(true);

    try {
      const movie = await Api(`api/Movie/${id}`).json<Movie>();
      setMovie(movie);
      //
    } catch (error) {
      setError(true);
      console.log("erro ao carregar detalhe do filme", error);
      //
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovie();
  }, []);

  if (isLoading) return <LoadingIndicator />;
  else if (isError || !movie) return <FailFetch />;

  return (
    <View style={styles.container}>
      <View style={styles.wrapper}>
        <View style={styles.topRow}>
          <View style={styles.imageCard}>
            <Image
              resizeMode="cover"
              style={styles.image}
              source={{ uri: movie.coverUrl }}
            />
          </View>

          <FavoriteComponent movie={movie} />
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.sectionTitle}>{movie.movieName}</Text>
          <Text style={styles.sectionDate}>
            Lançado em: {formatDate(movie.releasedAt)}
          </Text>

          <GenresContent genreString={movie.genres} />
          <Spacer size={15} />

          <Text style={styles.description}>{movie.description}</Text>
        </View>
      </View>
    </View>
  );
}

const getStyles = (width: number) =>
  StyleSheet.create({
    container: {
      flex: 1,
      padding: 16,
      backgroundColor: "#f5f5f5",
      alignItems: "center",
      paddingTop: 60,
    },
    wrapper: {
      width: "100%",
      maxWidth: 600,
    },
    topRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    image: {
      width: "100%",
      height: width * 1.5,
    },
    imageCard: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 5,
      backgroundColor: "#333",
      overflow: "hidden",
      width: "60%",
      borderRadius: 8,
      elevation: 8,
    },
    infoContainer: {
      marginTop: 16,
    },
    sectionTitle: {
      fontSize: 21,
      fontWeight: "700",
      color: "#555",
      marginTop: 10,
      marginBottom: 15,
      borderBottomWidth: 1,
      borderBottomColor: "#ddd",
      paddingBottom: 5,
    },
    sectionDate: {
      fontSize: 14,
      color: "#333",
      marginBottom: 8,
    },
    description: {
      fontSize: 16,
      lineHeight: 22,
      color: "#666",
    },
  });
