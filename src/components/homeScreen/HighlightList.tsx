import { Movie } from "@/src/api/movieResponsetypes";
import { getStyle } from "@/src/components/homeScreen/getStyle";
import DisplayIcon from "@/src/components/ListView/DisplayIcon";
import { router } from "expo-router";
import {
  FlatList,
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";

type Props = {
  movies: Movie[];
};

const HighlightList = ({ movies }: Props) => {
  const { width } = useWindowDimensions();

  const HIGHLIGHT_CARD_WIDTH = Math.min(width, 600) * 0.4;
  const styles = getStyle(HIGHLIGHT_CARD_WIDTH, width);

  const scrollProps = Platform.select({
    web: {
      showsHorizontalScrollIndicator: true,
    },
    default: {
      showsHorizontalScrollIndicator: false,
      snapToInterval: HIGHLIGHT_CARD_WIDTH + 16,
    },
  });

  const HighlightCard = ({ movie }: { movie: Movie }) => (
    <TouchableOpacity
      activeOpacity={0.9}
      style={styles.highlightCard}
      onPress={() =>
        router.navigate({
          pathname: "/protected/details",
          params: { id: movie.movieId },
        })
      }
    >
      <View style={styles.absoluteIcon}>{DisplayIcon(movie.favorited)}</View>

      <Image source={{ uri: movie.coverUrl }} style={styles.highlightImage} />
      <View style={styles.highlightOverlay}>
        <Text style={styles.highlightTitle} numberOfLines={1}>
          {movie.movieName}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <FlatList
      style={flatStyle.flat}
      data={movies}
      renderItem={({ item }) => <HighlightCard movie={item} />}
      keyExtractor={(item) => item.movieId}
      horizontal
      contentContainerStyle={styles.highlightList}
      snapToInterval={HIGHLIGHT_CARD_WIDTH + 16}
      {...scrollProps}
      decelerationRate="fast"
    />
  );
};

export default HighlightList;

const flatStyle = StyleSheet.create({
  flat: {
    paddingTop: 10,
    paddingBottom: 20,
    ...Platform.select({
      web: {
        overflow: "scroll",
      },
    }),
  },
});
