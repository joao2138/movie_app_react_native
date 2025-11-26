import StateGradientButton from "@/src/components/button/StateGradientBtn";
import Input from "@/src/components/input/Input";
import KeyboardScreen from "@/src/components/KeyBoard/KyboardScreen";
import StepIndicator from "@/src/components/StepIndicator/StepIndicator";
import { showInfoToast } from "@/src/components/toastBar/CustomToastApi";
import { RegisterValidator } from "@/src/inputValidator/registerValidator";
import { styles } from "@/src/styles/login/styles";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Link, router } from "expo-router";
import { useState } from "react";
import { Text, View } from "react-native";

export default function signUp1() {
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = () => {
    const error = RegisterValidator(userName, email);
    if (error) return showInfoToast(error);

    router.navigate({
      pathname: "/(login)/sign-up/sign-up-2",
      params: { userName, email },
    });
  };

  return (
    <KeyboardScreen contentContainerStyle={styles.container}>
      <Text style={styles.title}>Cadastrar</Text>

      <View style={styles.info}>
        <Text style={styles.text}>Crie um nome de usuario</Text>
        <Text style={styles.text}>
          O nome de usuario deve ter no mínimo 4 caracteres
        </Text>
        <Text style={styles.text}>e não deve conter o caracter arroba '@'</Text>
      </View>

      <View style={styles.textArea}>
        <Input
          autoCapitalize="none"
          autoCorrect={false}
          onChangeText={setUserName}
          placeholder="nome de usuário - obrigatorio"
        />

        <Input
          autoCapitalize="none"
          autoCorrect={false}
          onChangeText={setEmail}
          placeholder="email - opcional"
        />
      </View>

      <StateGradientButton
        title="Próximo"
        textStyle={{ fontSize: 18 }}
        disabled={userName.length < 4}
        icon={
          <MaterialCommunityIcons name="arrow-right" size={20} color={"#fff"} />
        }
        onPress={handleSubmit}
      />

      <StepIndicator currentIndex={0} totalIndex={2} />

      <Text style={styles.text}>
        Já possui uma conta? {""}
        <Link style={styles.linkText} href="/login/login">
          Faça login
        </Link>
      </Text>
    </KeyboardScreen>
  );
}
