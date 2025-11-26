import { Api } from "@/src/api/apiProvider/api.Ky";
import { getAccessToken } from "@/src/api/apiProvider/tokenStore";
import { router } from "expo-router";
import { TimeoutError } from "ky";
import { useEffect } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { useApiHandler } from "../api/apiHandler/useApiHandler";

export default function Index() {
  const { onSuccess } = useApiHandler({
    interceptors: interceptor,
    apiFN: async () => await Api("api/Auth"),
  });

  useEffect(() => {
    const checkAuth = async () => {
      const token = await getAccessToken();

      if (token == null) {
        router.replace("/login/login");
        return;
      }

      onSuccess((response) => {
        if (response.status === 204) {
          router.replace("/protected/home");
          return;
        }

        router.replace("/login/login");
      });
    };
    checkAuth();
  }, []);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" />
    </View>
  );
}

const styles = StyleSheet.create({
  text: {
    color: "green",
    fontWeight: "bold",
    fontSize: 40,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#b2b2b2ff",
    padding: 20,
    gap: 20,
  },
});

const interceptor = {
  predicate: (err: Error) => {
    const message = err.message.toLowerCase();
    const networkErr =
      message.includes("failed to fetch") ||
      message.includes("network request failed");
    return (
      err instanceof TypeError || err instanceof TimeoutError || networkErr
    );
  },
  handler: (err: Error) => {
    router.replace({
      pathname: "/(erro)/errorView",
      params: { message: err.message },
    });
  },
};
