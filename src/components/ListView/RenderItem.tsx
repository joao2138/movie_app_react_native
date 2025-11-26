import { parseDateToYear } from "@/src/Date/ParseDateToYear";
import { router } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Movie } from "../../api/movieResponsetypes";
import DisplayIcon from "./DisplayIcon";
import GenresContent from "./GenresContent";

const RenderItem = ({ item, width }: { item: Movie; width: number }) => {
  const NUMBER_GENRES_DISPLAY = width < 500 ? 2 : 3;

  const ITEM_CONTAINER_MAX_WIDTH = 500;
  const SMALL = width < 410;

  const IMAGE_WIDTH = SMALL ? 130.2 : 140;

  const PADDING = 31;

  //22 = imageCard.marginRight + itemContainer.paddingEnd + 2 itemContainer.borderWidth
  const DETAILS_CONTAINER_WIDTH =
    Math.min(width, ITEM_CONTAINER_MAX_WIDTH + PADDING) -
    (22 + IMAGE_WIDTH) -
    PADDING;

  return (
    <Pressable onPress={() => HandleNavigation(item)}>
      <View
        style={[styles.itemContainer, { maxWidth: ITEM_CONTAINER_MAX_WIDTH }]}
      >
        <View
          style={[
            styles.imageCard,
            { width: IMAGE_WIDTH, height: IMAGE_WIDTH * 1.3 },
          ]}
        >
          <Image
            resizeMode="cover"
            style={styles.image}
            source={{ uri: item.coverUrl }}
          />
        </View>
        <View style={[styles.details, { width: DETAILS_CONTAINER_WIDTH }]}>
          <View style={styles.absoluteIcon}>{DisplayIcon(item.favorited)}</View>

          <View style={styles.header}>
            <Text numberOfLines={2} style={[styles.title]}>
              {item.movieName}
            </Text>
          </View>

          <View style={[styles.movieInfo]}>
            <Text style={[styles.text, { marginBottom: 3 }]}>
              Ano: {parseDateToYear(item.releasedAt)}
            </Text>

            <GenresContent
              genreString={item.genres}
              quantity={NUMBER_GENRES_DISPLAY}
            />
          </View>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  titleSmall: {
    fontSize: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    flexShrink: 1,
    flexWrap: "wrap",
    color: "#333",
  },
  text: {
    fontSize: 15,
    fontWeight: "500",
    color: "#555",
  },
  itemContainer: {
    flexDirection: "row",
    paddingBottom: 1,
    paddingEnd: 10,
    borderRadius: 10,
    backgroundColor: "#fff",
    justifyContent: "flex-start",
    alignContent: "flex-start",
    flex: 1,
    position: "relative",
    borderColor: "#ECECEC",
    borderWidth: 1,
  },
  imageCard: {
    borderRadius: 10,
    overflow: "hidden",
    backgroundColor: "#d8d8d8ff",
    marginRight: 10,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  absoluteIcon: {
    position: "absolute",
    top: 5,
    right: 0,
    zIndex: 1,
  },
  header: {
    alignItems: "flex-start",
    width: "100%",
    marginTop: 12,
  },
  details: {
    // width: DETAILS_CONTAINER_WIDTH,
    flexDirection: "column",
    flexGrow: 1,
    justifyContent: "space-between",
    alignItems: "flex-start",
    flexWrap: "wrap",
    paddingBottom: 4,
  },
  movieInfo: {
    padding: 2,
    flexDirection: "column",
    flexWrap: "wrap",
    // flexGrow: 0.5,
    // height: "auto",
    // width: "98%",
    // borderColor: "#6f06d9ff",
    // borderWidth: 1,
  },
});

const HandleNavigation = (movie: Movie) => {
  router.push({
    pathname: "/protected/details",
    params: { id: movie.movieId },
  });
};

export default RenderItem;
