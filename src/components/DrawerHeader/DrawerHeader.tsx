import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import UserIconHeader from "./UserIconHeader";

const DrawerHeader = () => {
  const gotoSearchRoute = () => {
    router.navigate("/protected/(stack)/search");
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={gotoSearchRoute} style={styles.iconButton}>
        <Ionicons
          style={{ padding: 0, margin: 0 }}
          name="search"
          size={25}
          color="black"
        />
      </TouchableOpacity>

      <UserIconHeader />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 10,
  },
  iconButton: {
    marginRight: 15,
    padding: 7,
  },
});

export default DrawerHeader;
