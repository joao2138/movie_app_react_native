import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  ViewProps,
  ViewStyle,
} from "react-native";

type KeyboardScreenProps = React.PropsWithChildren<{
  style?: ViewStyle;
  contentContainerStyle?: ViewStyle;
  behavior?: "padding" | "height" | "position";
}> &
  ViewProps;

const KeyboardScreen: React.FC<KeyboardScreenProps> = ({
  children,
  style,
  contentContainerStyle,
  behavior = Platform.OS === "ios" ? "padding" : "height",
  ...rest
}) => {
  return (
    <KeyboardAvoidingView
      style={[styles.flex, style]}
      behavior={behavior}
      {...rest}
    >
      <ScrollView
        contentContainerStyle={[styles.content, contentContainerStyle]}
        keyboardShouldPersistTaps="handled"
      >
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default KeyboardScreen;
