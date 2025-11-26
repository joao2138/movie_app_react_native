import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  Pressable,
  StyleProp,
  StyleSheet,
  TextInput,
  TextInputProps,
  TextStyle,
  View,
  ViewStyle,
} from "react-native";
import { inputStyles } from "./styles";

type PasswordInputProps = TextInputProps & {
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  showPassword?: boolean;
  onTogglePassword?: () => void;
  hideIcon?: boolean;
};

export default function PasswordInput({
  style,
  textStyle,
  showPassword: showPasswordProp,
  onTogglePassword,
  hideIcon = false,
  ...rest
}: PasswordInputProps) {
  const [internalShowPassword, setInternalShowPassword] = useState(true);
  const showPassword = showPasswordProp ?? internalShowPassword;

  const handleToggle = () => {
    if (onTogglePassword) {
      onTogglePassword();
    } else {
      setInternalShowPassword((prev) => !prev);
    }
  };

  return (
    <View style={[styles.wrapper, style]}>
      <TextInput
        secureTextEntry={showPassword}
        placeholderTextColor="#888"
        autoCapitalize="none"
        autoCorrect={false}
        underlineColorAndroid="transparent"
        style={[inputStyles.input, inputStyles.textInputStyle, textStyle]}
        aria-hidden={false}
        {...rest}
      />

      {!hideIcon && (
        <Pressable onPress={handleToggle} style={styles.icon}>
          <Ionicons
            name={showPassword ? "eye-off" : "eye"}
            size={22}
            color="#888"
          />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    ...inputStyles.default,
    flexDirection: "row",
    alignItems: "center",
    maxWidth: 500,
    paddingVertical: 0,
  },
  icon: {
    paddingLeft: 8,
    justifyContent: "center",
    alignItems: "center",
  },
});
