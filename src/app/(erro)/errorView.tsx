import CustomBtn from "@/src/components/button/CustomBtn";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { router, useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, useWindowDimensions, View } from "react-native";

export default function ErrorView() {
  const { message } = useLocalSearchParams<{ message?: string }>();
  const { width } = useWindowDimensions();

  const SMALL = width < 450;

  return (
    <View style={styles.container}>
      <MaterialCommunityIcons
        name="server-network-off"
        size={60}
        color="#333"
      />

      <Text style={[styles.normalText, SMALL && styles.smallText]}>
        Não foi possivel estabelecer conexão com o servidor
      </Text>

      <Text style={[styles.normalText, SMALL && styles.smallText]}>
        Tente novamente mais tarde
      </Text>

      <Text style={[styles.normalText, SMALL && styles.smallText]}>
        {message ? `Error code ${message}` : ""}
      </Text>

      <CustomBtn style={styles.btn} title="Voltar" onPress={returnAction} />
    </View>
  );
}

const TEXT_COLOR = "#555";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 30,
    backgroundColor: "#f5f5f5",
  },
  normalText: {
    color: TEXT_COLOR,
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
  smallText: {
    fontSize: 15,
  },
  btn: {
    width: "auto",
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 25,
    borderWidth: 1,
    overflow: "hidden",
  },
  btnText: {
    color: "white",
    fontSize: 18,
  },
});

const returnAction = () =>
  router.canGoBack() ? router.back() : router.navigate("/login/login");
