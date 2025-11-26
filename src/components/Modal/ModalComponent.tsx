import { Api } from "@/src/api/apiProvider/api.Ky";
import { clearTokens } from "@/src/api/apiProvider/tokenStore";
import { router } from "expo-router";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import CustomBtn from "../button/CustomBtn";
import Spacer from "../spacer/spacer";
type Props = {
  isVisible: boolean;
  toggleState: () => void;
};

function ModalComponent({ isVisible, toggleState }: Props) {
  return (
    <Modal transparent visible={isVisible} animationType="slide">
      <Pressable style={{ height: "100%" }} onPress={toggleState}>
        <View style={styles.container}>
          <Pressable>
            <View style={styles.infoView}>
              <Text style={styles.text}>Tem certeza que deseja sair?</Text>
              <View style={styles.actionsContainer}>
                <CustomBtn
                  activeOpacity={0.2}
                  style={{ width: 80 }}
                  textStyle={{ fontSize: 12 }}
                  title="Voltar"
                  onPress={toggleState}
                />
                <Spacer size={10} />

                <CustomBtn
                  activeOpacity={0.2}
                  style={{ width: 80, backgroundColor: "#FF3B30" }}
                  textStyle={{ fontSize: 12 }}
                  title="Sair"
                  onPress={handleExit}
                />
              </View>
            </View>
          </Pressable>
        </View>
      </Pressable>
    </Modal>
  );
}

export default ModalComponent;

const handleExit = async () => {
  try {
    await Api("api/auth/logout");
  } catch (error) {
    console.error("ocorreu um erro ao fazer logout:", error);
  }

  await clearTokens();
  router.replace("/login/login");
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: "53%",
    top: "50%",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
  },
  infoView: {
    width: 250,
    height: 200,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "space-evenly",
    backgroundColor: "#f5f5f5",
  },
  text: {
    color: "#555",
    fontSize: 17,
    fontWeight: 600,
  },
  actionsContainer: {
    flexDirection: "row",
  },
});
