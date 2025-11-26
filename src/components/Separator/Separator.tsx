import { StyleSheet, View } from "react-native";

const Separator = () => <View style={separetorStyle.separetor} />;

const separetorStyle = StyleSheet.create({
  separetor: {
    width: "100%",
    marginVertical: 5,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
});

export default Separator;
