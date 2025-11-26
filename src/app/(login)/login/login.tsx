import { useApiHandler } from "@/src/api/apiHandler/useApiHandler";
import { Api } from "@/src/api/apiProvider/api.Ky";
import { setTokens } from "@/src/api/apiProvider/tokenStore";
import { refreshTokenResponse } from "@/src/api/responseTypes";
import StateGradientButton from "@/src/components/button/StateGradientBtn";
import Input from "@/src/components/input/Input";
import PasswordInput from "@/src/components/input/PasswordInput";
import KeyboardScreen from "@/src/components/KeyBoard/KyboardScreen";
import { showInfoToast } from "@/src/components/toastBar/CustomToastApi";
import { LoginValidator } from "@/src/inputValidator/loginValidator";
import { styles } from "@/src/styles/login/styles";
import { Link, router } from "expo-router";
import { HTTPError, KyResponse } from "ky";
import { useState } from "react";
import { Text, View } from "react-native";

export default function login() {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");

  const { isLoading, onSuccess } = useApiHandler({
    interceptors: interceptor,
    apiFN: () => {
      return Api.post("api/Auth/login", {
        json: {
          userName: userName,
          password: password,
        },
      });
    },
  });

  const handleSubmit = async () => {
    const error = LoginValidator(userName, password);
    if (error) return showInfoToast(error);

    await onSuccess(handleLogin);
  };

  return (
    <KeyboardScreen contentContainerStyle={styles.container}>
      <Text style={styles.title}>Login</Text>

      <View style={styles.textArea}>
        <Input
          autoCapitalize="none"
          autoCorrect={false}
          onChangeText={setUserName}
          placeholder="Usuário ou email"
        />

        <PasswordInput
          onChangeText={setPassword}
          onSubmitEditing={handleSubmit}
          placeholder="Senha"
        />
      </View>

      <StateGradientButton
        title="Login"
        textStyle={{ fontSize: 18 }}
        isLoading={isLoading}
        onPress={handleSubmit}
      />

      <Text style={styles.text}>
        Não tem uma conta? {""}
        <Link style={styles.linkText} href="/(login)/sign-up/sign-up-1">
          Cadastre-se
        </Link>
      </Text>
    </KeyboardScreen>
  );
}

const handleLogin = async (response: KyResponse<unknown>) => {
  const tokens = await response.json<refreshTokenResponse>();
  await setTokens(tokens);

  router.replace("/protected/home");
};

const interceptor = {
  predicate: (err: Error, body: any) =>
    err instanceof HTTPError && body?.errorCode === "invalid_credentials",
  handler: () => showInfoToast("Usuário ou senha incorreto"),
};
