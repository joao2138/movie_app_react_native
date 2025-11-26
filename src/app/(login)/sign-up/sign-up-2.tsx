import { useApiHandler } from "@/src/api/apiHandler/useApiHandler";
import { Api } from "@/src/api/apiProvider/api.Ky";
import { setTokens } from "@/src/api/apiProvider/tokenStore";
import { refreshTokenResponse } from "@/src/api/responseTypes";
import StateGradientButton from "@/src/components/button/StateGradientBtn";
import PasswordInput from "@/src/components/input/PasswordInput";
import KeyboardScreen from "@/src/components/KeyBoard/KyboardScreen";
import StepIndicator from "@/src/components/StepIndicator/StepIndicator";
import { showInfoToast } from "@/src/components/toastBar/CustomToastApi";
import { RegisterPassValidator } from "@/src/inputValidator/registerPasswordValidator";
import { styles } from "@/src/styles/login/styles";
import { Link, router, useLocalSearchParams } from "expo-router";
import { HTTPError, KyResponse } from "ky";
import { useState } from "react";
import { Text, View } from "react-native";

export default function signUp2() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(true);

  const { userName, email } = useLocalSearchParams<{
    userName: string;
    email: string;
  }>();

  const handleSubmit = () => {
    const error = RegisterPassValidator(password, confirmPassword);
    if (error) return showInfoToast(error);

    onSuccess(handleLogin);
  };

  const { isLoading, onSuccess } = useApiHandler({
    interceptors: interceptors,
    apiFN: () => {
      return Api.post("api/Account/register", {
        json: {
          userName: userName,
          password: password,
          email: email ? email : null, //preciso enviar null explicitamente
        }, //pois uma string vazia o servidor tenta validar o campo email
      }); //o campo textInput sempre retorna uma string vazia
    }, //então faço essa validação simples para enviar null explicitamente
  });

  return (
    <KeyboardScreen contentContainerStyle={styles.container}>
      <Text style={styles.title}>Cadastrar</Text>

      <View style={styles.info}>
        <Text style={styles.text}>Crie uma senha forte</Text>
        <Text style={styles.text}>
          A senha deve ter pelo menos 8 caracteres
        </Text>
        <Text style={styles.text}>
          É recomendado usar letras, números e simbolos
        </Text>
      </View>

      <View style={styles.passSection}>
        <PasswordInput
          showPassword={showPassword}
          onTogglePassword={() => setShowPassword((prev) => !prev)}
          onChangeText={setPassword}
          placeholder="senha"
        />

        <PasswordInput
          showPassword={showPassword}
          onTogglePassword={() => setShowPassword((prev) => !prev)}
          hideIcon
          onChangeText={setConfirmPassword}
          placeholder="confirme a senha"
          onSubmitEditing={handleSubmit}
        />
      </View>

      <StateGradientButton
        title="Cadastrar"
        textStyle={{ fontSize: 18 }}
        isLoading={isLoading}
        disabled={password.length < 8 || confirmPassword.length < 8}
        onPress={handleSubmit}
      />

      <StepIndicator currentIndex={1} totalIndex={2} />

      <Text style={styles.text}>
        Já possui uma conta? {""}
        <Link style={styles.linkText} href="/login/login">
          Faça login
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

const interceptors = [
  {
    predicate: (err: Error, body: any) =>
      err instanceof HTTPError && body?.errorCode === "email_not_available",
    handler: () => showInfoToast("Este email não está disponivel"),
  },
  {
    predicate: (err: Error, body: any) =>
      err instanceof HTTPError && body?.errorCode === "user_name_not_available",
    handler: () => showInfoToast("Este nome de usuário não está disponivel"),
  },
];
