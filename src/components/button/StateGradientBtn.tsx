import { LinearGradient, LinearGradientProps } from "expo-linear-gradient";
import React, { useEffect, useRef } from "react";
import {
  ActivityIndicator,
  Animated,
  ColorValue,
  Platform,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
  ViewStyle,
} from "react-native";
import { btnStyles } from "./styles";

type ReadOnlyColorValue = readonly [ColorValue, ColorValue, ...ColorValue[]];

type Props = TouchableOpacityProps & {
  title?: string;
  isLoading?: boolean;
  colors?: ReadOnlyColorValue;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  start?: LinearGradientProps["start"];
  end?: LinearGradientProps["end"];
  icon?: React.ReactNode;
  disabled?: boolean;
};

const StateGradientButton = ({
  title,
  colors = ["#0095FF", "#1866F5", "#003AAF"],
  style,
  textStyle,
  isLoading = false,
  start = { x: 0, y: 0 },
  end = { x: 1, y: 1 },
  icon,
  disabled = undefined,
  ...rest
}: Props) => {
  const textOpacity = useRef(new Animated.Value(isLoading ? 0 : 1)).current;
  const loaderOpacity = useRef(new Animated.Value(isLoading ? 1 : 0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(textOpacity, {
        toValue: isLoading ? 0 : 1,
        duration: 200,
        useNativeDriver: Platform.OS !== "web",
      }),
      Animated.timing(loaderOpacity, {
        toValue: isLoading ? 1 : 0,
        duration: 200,
        useNativeDriver: Platform.OS !== "web",
      }),
    ]).start();
  }, [isLoading]);

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      disabled={disabled != undefined ? disabled : isLoading}
      style={[btnStyles.default, style]}
      {...rest}
    >
      <LinearGradient
        colors={disabled != undefined && disabled ? disabledBtnColor : colors}
        style={styles.gradientButton}
        start={start}
        end={end}
      >
        <Animated.View style={{ position: "absolute", opacity: textOpacity }}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            {!!icon && <View style={{ marginRight: 8 }}>{icon}</View>}
            <Text style={[{ color: "#fff", fontWeight: "bold" }, textStyle]}>
              {title}
            </Text>
          </View>
        </Animated.View>

        <Animated.View style={{ opacity: loaderOpacity }}>
          <ActivityIndicator color="#fff" size="small" />
        </Animated.View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const disabledBtnColor: ReadOnlyColorValue = [
  "#a1a1a1ff",
  "#797979ff",
  "#373737ff",
];

const styles = StyleSheet.create({
  gradientButton: {
    paddingVertical: 15,
    paddingHorizontal: 30,
    alignItems: "center",
    justifyContent: "center",
  },
});

export default StateGradientButton;
