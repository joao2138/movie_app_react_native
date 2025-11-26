import { View } from "react-native";

type SpacerProps = {
  size?: number;
  width?: number,
  height?: number
};

const Spacer = ({ size = 0, width, height }: SpacerProps) => (
  <View style={ {width: width ?? size,  height: height ?? size }} />
);

export default Spacer;
