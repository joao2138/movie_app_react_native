import { useUser } from "@/src/contexts/userContext";
import { router } from "expo-router";
import React, { useEffect } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

const UserIconHeader = () => {
  const { user, isLoading, fetchUser } = useUser();

  const gotoProfile = () => {
    router.navigate("/protected/(stack)/profile");
  };

  useEffect(() => {
    if (!user) fetchUser();
  }, []);

  if (isLoading || !user) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="small" color="#007AFF" />
      </View>
    );
  }

  const letter = user ? user.userName[0] : "A";

  return (
    <Pressable onPress={gotoProfile} style={styles.container}>
      <View style={styles.circleWrapper}>
        <Text style={styles.text}>{letter}</Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingRight: 15,
    justifyContent: "center",
  },
  circleWrapper: {
    width: 28,
    height: 28,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#007AFF",
    borderRadius: "50%",
  },
  text: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
});

export default UserIconHeader;
