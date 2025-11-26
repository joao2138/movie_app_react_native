 import { StyleSheet } from 'react-native';
 
 export const getStyle = (HIGHLIGHT_CARD_WIDTH:number, width:number) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
    loadingContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#f5f5f5",
    },
    sectionTitle: {
      fontSize: 22,
      fontWeight: "bold",
      color: "#555",
      paddingHorizontal: 15,
      marginBottom: 5,
    },
    highlightSection: {
      paddingVertical: 15,
    },
    highlightList: {
      paddingHorizontal: 15,
    },
    absoluteIcon: {
      position: "absolute",
      top: 7,
      right: 7,
      zIndex: 1,
    },
    highlightCard: {
      width: HIGHLIGHT_CARD_WIDTH, 
      height: HIGHLIGHT_CARD_WIDTH * 1.5, 
      borderRadius: 8,
      marginRight: 15,
      overflow: "hidden",
      backgroundColor: "#333",
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 5,
      elevation: 8,
      position: "relative",
    },
    highlightImage: {
      width: "100%",
      height: "100%",
      position: "absolute",
    },
    highlightOverlay: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: "rgba(0, 0, 0, 0.5)",
    },
    highlightTitle: {
      fontSize: width < 450 ? 14 : 18,
      fontWeight: "700",
      color: "#fff",
      padding: 5,
    },
    mainContent: {
      paddingVertical: 20,
    },
    placeholderText: {
      color: "#888",
      fontSize: 16,
      paddingHorizontal: 15,
    },
  });