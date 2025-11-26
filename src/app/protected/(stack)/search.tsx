import InputWithClear from "@/src/components/input/InputWithClear";
import SearchListView from "@/src/components/ListView/SearchListView";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Search() {
  const [query, setQuery] = useState("");
  const clear = () => setQuery("");

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchArea}>
        <View>
          <Pressable onPress={goBack}>
            <Ionicons name={"arrow-back"} size={23} color="black" />
          </Pressable>
        </View>

        <View style={{ flex: 1, maxWidth: 500 }}>
          <InputWithClear
            onPressIcon={clear}
            value={query}
            onChangeText={setQuery}
          />
        </View>
      </View>

      <View style={styles.content}>
        <SearchListView query={query} />
      </View>
    </SafeAreaView>
  );
}

const goBack = () => {
  router.canGoBack() ? router.back() : router.navigate("/protected/home");
};

const styles = StyleSheet.create({
  searchArea: {
    width: "100%",
    maxWidth: "auto",
    flexDirection: "row",
    height: 63,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  container: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 10,
    gap: 2,
    backgroundColor: "#f5f5f5",
  },
  content: {
    flex: 1,
    maxWidth: 580,
  },
});
