import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

export default function FailFetch() {
  return (
    <View style={styles.container}>
      <View style={styles.message}>
        <Ionicons color={"#d5b86dff"} size={32} name="warning-outline" />
        <Text>Ocorreu um erro ao retornar os dados do filme</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff",
    alignItems: "center",
  },
  message: {
    padding: 50,
    gap: 10,
    borderRadius: 20,
    borderColor: "#ECECEC",
    borderWidth: 1,
    backgroundColor: "#e4e4e4ff",
    alignItems: "center",
  },
});
