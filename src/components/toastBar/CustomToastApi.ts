import Toast from "react-native-toast-message";

export function showInfoToast(text: string){
  Toast.show({
    type: "info",
    text1: text,
    position: "top",
    visibilityTime: 8000,
    autoHide: true
  });
}


export function showErrorToast(text: string, text2?:string) {
  Toast.show({
    type: "error",
    text1: text,
    text2: text2,
    position: "top",
    autoHide: false
  });
}