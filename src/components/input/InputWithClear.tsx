import { Ionicons } from "@expo/vector-icons";
import React from "react";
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
import Spacer from "../spacer/spacer";
import { inputStyles } from "./styles";

type InputWithClearProps = TextInputProps & {
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  onPressIcon?: () => void;
  value?: string;
};

export default function InputWithClear({
  style,
  textStyle,
  onPressIcon,
  value,
  ...rest
}: InputWithClearProps) {
  const showClearIcon = !!value && value.length > 0;

  return (
    <View style={[styles.wrapper, style]}>
      <TextInput
        placeholderTextColor="#888"
        style={[inputStyles.input, inputStyles.textInputStyle, textStyle]}
        {...rest}
        value={value}
      />

      <Pressable
        onPress={onPressIcon}
        style={styles.icon}
        disabled={!showClearIcon}
      >
        {showClearIcon ? (
          <Ionicons name={"close-circle"} size={22} color="#888" />
        ) : (
          <Spacer size={22} />
        )}
      </Pressable>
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
