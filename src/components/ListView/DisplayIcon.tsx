import { Ionicons } from "@expo/vector-icons";
import { View } from "react-native";
import Spacer from "../spacer/spacer";

const DisplayIcon = (isFavorited: boolean) => {
  if (isFavorited)
    return (
      <View>
        <Ionicons size={12} name="bookmarks" color={"black"} />
      </View>
    );

  return <Spacer size={12} />;
};

export default DisplayIcon;
