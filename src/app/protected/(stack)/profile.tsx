import CustomBtn from "@/src/components/button/CustomBtn";
import LoadingIndicator from "@/src/components/ListView/LoadingIndicator";
import ModalComponent from "@/src/components/Modal/ModalComponent";
import { useUser } from "@/src/contexts/userContext";
import { formatDate } from "@/src/Date/FormatDate";
import { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

export default function Profile() {
  const { user, isLoading, fetchUser } = useUser();
  const [isOpen, setOpen] = useState(false);
  const { width } = useWindowDimensions();

  useEffect(() => {
    if (!user) fetchUser();
  }, []);

  if (isLoading || !user) return <LoadingIndicator />;

  const toggleOpen = () => setOpen(!isOpen);

  const styles = getStyles(width);

  return (
    <View style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <View style={styles.avatarPlaceholder}>
            <Text numberOfLines={1} style={styles.avatarText}>
              {user.userName.charAt(0)}
            </Text>
          </View>

          <Text style={styles.userNameText}>{user.userName}</Text>

          <View style={styles.actionButtonContainer}>
            <CustomBtn
              activeOpacity={0.2}
              style={styles.logoutButton}
              textStyle={styles.logoutButtonText}
              title="Sair"
              onPress={toggleOpen}
            />
          </View>
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.sectionTitle}>Detalhes da Conta</Text>

          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>ID do Usuário:</Text>
            <Text style={styles.infoValue}>{user.id}</Text>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Nome de Usuário:</Text>
            <Text style={styles.infoValue}>{user.userName}</Text>
          </View>

          {!!user.email && (
            <View style={styles.infoCard}>
              <Text style={styles.infoLabel}>Email:</Text>
              <Text style={styles.infoValue}>{user.email}</Text>
            </View>
          )}

          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Criado em:</Text>
            <Text style={styles.infoValue}>{formatDate(user.createdAt)}</Text>
          </View>
        </View>
      </ScrollView>

      <ModalComponent isVisible={isOpen} toggleState={toggleOpen} />
    </View>
  );
}

const getStyles = (width: number) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: "#f5f5f5",
      alignItems: "center",
      paddingTop: 40,
    },
    scrollContainer: {
      paddingHorizontal: width > 600 ? 40 : 20,
      paddingVertical: 20,
      alignItems: "center",
      maxWidth: 850,
    },
    header: {
      width: "100%",
      alignItems: "center",
      marginBottom: 30,
      backgroundColor: "#fff",
      borderRadius: 12,
      padding: 20,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 3.84,
      elevation: 5,
    },
    avatarPlaceholder: {
      width: 100,
      height: 100,
      borderRadius: 50,
      backgroundColor: "#007AFF",
      justifyContent: "center",
      alignItems: "center",
      marginBottom: 15,
    },
    avatarText: {
      fontSize: 48,
      color: "#fff",
      fontWeight: "bold",
    },
    userNameText: {
      fontSize: width > 600 ? 30 : 24,
      fontWeight: "bold",
      color: "#333",
      marginBottom: 10,
    },
    actionButtonContainer: {
      marginTop: 10,
      width: width > 600 ? "40%" : "60%",
      maxWidth: 150,
    },
    logoutButton: {
      backgroundColor: "#FF3B30",
    },
    logoutButtonText: {
      fontSize: 16,
      color: "#fff",
    },

    infoContainer: {
      width: "100%",
      maxWidth: 800,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: "600",
      color: "#555",
      marginTop: 10,
      marginBottom: 15,
      borderBottomWidth: 1,
      borderBottomColor: "#ddd",
      paddingBottom: 5,
    },
    infoCard: {
      flexDirection: width > 600 ? "row" : "column",
      justifyContent: "space-between",
      alignItems: width > 600 ? "center" : "flex-start",
      backgroundColor: "#fff",
      padding: 15,
      borderRadius: 8,
      marginBottom: 10,
      borderLeftWidth: 5,
      borderLeftColor: "#007AFF",
    },
    infoLabel: {
      fontSize: 16,
      fontWeight: "bold",
      color: "#333",
      width: width > 600 ? "30%" : "100%",
      marginBottom: width > 600 ? 0 : 5,
    },
    infoValue: {
      fontSize: 16,
      color: "#666",
      width: width > 600 ? "70%" : "100%",
      textAlign: width > 600 ? "right" : "left",
    },
  });
