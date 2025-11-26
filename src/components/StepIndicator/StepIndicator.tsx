import { StyleSheet, View } from "react-native";

type StepIndicatorProps = {
  currentIndex: number;
  totalIndex: number;
};

export default function StepIndicator({
  currentIndex,
  totalIndex,
}: StepIndicatorProps) {
  return (
    <View style={styles.container}>
      {Array.from({ length: totalIndex }).map((_, index) => (
        <View
          key={index}
          style={[
            styles.dot,
            index === currentIndex ? styles.activeDot : styles.inactiveDot,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    paddingVertical: 16,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 6,
  },
  activeDot: {
    backgroundColor: "#2369ffff",
  },
  inactiveDot: {
    backgroundColor: "#ccc",
  },
});
