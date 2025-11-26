// import { Platform, StyleSheet } from "react-native";

// export const inputStyles = StyleSheet.create({
//     default:{
//       width: "100%",
//       height:"auto",
//       paddingVertical:15,
//       paddingHorizontal:12,
//       fontSize:16,
//       backgroundColor: "#f8f8f8ff",
//       borderColor: "#12121214",
//       borderRadius: 25,
//       borderWidth: 1,
//       overflow: "hidden",
//       margin: 0,
//       ...Platform.select({
//             web: {
//               outlineWidth: 0,
//               outlineColor: "transparent",
//             },
//           }),
//     }
//   });


import { Platform, StyleSheet } from 'react-native';

export const inputStyles = StyleSheet.create({
  default: {
    width: '100%',
    paddingVertical: 15,
    paddingHorizontal: 12,
    backgroundColor: '#f8f8f8ff',
    borderColor: '#ECECEC',
    borderRadius: 25,
    borderWidth: 1,
    overflow: 'hidden',
    margin: 0,
    ...Platform.select({
      web: {
        outlineWidth: 0,
        outlineColor: 'transparent',
      },
    }),
  },
  input: {
    flex: 1,
    borderWidth: 0,
    backgroundColor: 'transparent',
    includeFontPadding: false,
    paddingVertical: 15,
    textAlignVertical: 'center',
    ...Platform.select({
      web: {
        outlineWidth: 0,
      },
    }),
  },
  textInputStyle:{
    fontSize: 16,
    fontWeight:500,
    color: '#333',
  }
});