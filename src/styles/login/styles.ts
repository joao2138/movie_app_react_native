import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  info: {
    maxWidth: 500,
    width: "100%",
    minHeight: 100,
    gap: 6,
    fontSize: 16,
    paddingHorizontal: 10,
    justifyContent: "center"
  },
  container: {
    flex: 1,
    justifyContent: "space-around",
    alignItems: "center",
    padding: 20,
    minHeight: 660,
    backgroundColor: "#f5f5f5"
  },
  linkText: {
    color: "#1866F5",
    fontWeight: "bold",
    fontSize: 15,
  },
  title: {
    color: "#1866F5",
    fontWeight: "bold",
    fontSize: 40,
  },
  text: {
    color: "#555",
    fontWeight: "600",
    fontSize: 15,
  },
  textArea: {
    width: "100%",
    gap: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  passSection: {
    gap: 20,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },
});