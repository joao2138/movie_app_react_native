import Toast from "react-native-toast-message";

export const defaultFallbackError = (error: unknown) =>
{
  const message = error instanceof Error ? error.message : "erro desconhecido";

  Toast.show({
    type: "error",
    text1: `Ocorreu um erro não esperado - ${typeof(error)} `,
    text2: message,
    position: "top",
    autoHide: false
    
  });

  console.log(`exception: ${typeof(error)} \n${error}`);
}
