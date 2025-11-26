import FavoriteListView from "@/src/components/ListView/FavotesListView";
import Spacer from "@/src/components/spacer/spacer";
import { StyleSheet, View } from "react-native";

export default function Favorites() {
  return (
    <View style={styles.container}>
      <Spacer size={10} />
      <View style={styles.content}>
        <FavoriteListView />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 10,
  },
  content: {
    flex: 1,
    maxWidth: 600,
  },
});
