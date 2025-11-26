import { Dimensions } from 'react-native';
import { BaseToast, ErrorToast, InfoToast } from 'react-native-toast-message';


const {width} = Dimensions.get('window');
const textFontSize = width < 400 ? 13 : 15;

//estilos base
const toastBaseStyle = {
  overflow: 'hidden',
  width: "95%",
  maxWidth: 500,
  borderRadius: 15,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.25,
  shadowRadius: 3.84,
  elevation: 5,
  borderLeftWidth: 0,
  containerStyle: {
    paddingHorizontal: 15, 
     backgroundColor: "#ECECEC"
  },
  
};


const toastFail ={
  containerStyle: {
    paddingHorizontal: 15, 
    backgroundColor: "#d5322aff"
  }
}
//


export const toastConfig = {
  success: (props) => (
      <BaseToast
        {...props}
        style={toastBaseStyle}
        contentContainerStyle={toastBaseStyle.containerStyle}
        text1Style={{
          fontSize: textFontSize,
          fontWeight: '500',
          color:"#666",
        }}
        text2Style={{
        fontSize: textFontSize,
        fontWeight: '500',
        color:"#999"
      }}
      />
  ),

  error: (props) => (
    <ErrorToast
      {...props}
      style={toastBaseStyle} 
      contentContainerStyle={toastFail.containerStyle} 
      text1Style={{
        fontSize: textFontSize,
        fontWeight: '500',
        color:"#fff"
      }}
      text2Style={{
        fontSize: textFontSize,
        fontWeight: '500',
        color:"#eee"
      }}
    />
  ),

  info: (props) => (
    <InfoToast
      {...props}
      style={toastBaseStyle} 
      contentContainerStyle={toastBaseStyle.containerStyle}
      text1Style={{
        fontSize: textFontSize,
        fontWeight: '500',
        color:"#666"
      }}
    />
  ),
  
};