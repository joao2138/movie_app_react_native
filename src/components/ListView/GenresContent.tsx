import { StyleSheet, Text, View } from "react-native";

type Props = {
  genreString: string;
  quantity?: number;
};

const GenresContent = ({ genreString, quantity }: Props) => {
  const genres = genreString.split(",");

  if (quantity) {
    const genresSlice = genres.slice(0, quantity);

    return (
      <View style={styles.container}>
        {genresSlice.map((genre, index) => (
          <View key={index} style={styles.content}>
            <Text style={styles.text}>{genre.trim()}</Text>
          </View>
        ))}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {genres.map((genre, index) => (
        <View key={index} style={styles.content}>
          <Text style={styles.text}>{genre.trim()}</Text>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flexDirection: "row",
    gap: 6,
    flexWrap: "wrap",
    justifyContent: "flex-start",
    overflow: "hidden",
  },
  content: {
    padding: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#9AB0CD",
    justifyContent: "center",
    alignItems: "center",
    margin: 1,
  },
  text: {
    fontSize: 12,
    color: "#666",
    fontWeight: 500,
  },
  textBottom: {
    textAlignVertical: "bottom",
    paddingTop: 15,
  },
});

export default GenresContent;
