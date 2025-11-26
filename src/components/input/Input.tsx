import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from "react-native";
import { inputStyles } from "./styles";

type InputProps = TextInputProps & {
  label?: string;
};

export default function Input({ label, style, ...rest }: InputProps) {
  return (
    <View style={styles.viewInput}>
      {label && <Text style={styles.label}>{label}</Text>}

      <TextInput
        placeholderTextColor="#888"
        style={[inputStyles.default, inputStyles.textInputStyle, style]}
        {...rest}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  viewInput: {
    maxWidth: 500,
    width: "100%",
    height: "auto",
  },
  label: {
    paddingBottom: 2,
  },
});
