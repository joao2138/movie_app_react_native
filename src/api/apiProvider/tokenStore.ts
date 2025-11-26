import AsyncStorage from '@react-native-async-storage/async-storage';
import { refreshTokenResponse } from '../responseTypes';


export async function getAccessToken(): Promise<string | null> {
  const accessToken = await AsyncStorage.getItem('accessToken');
  return accessToken;
}


export async function getRefreshToken(): Promise<string | null> {
  const refreshToken = await AsyncStorage.getItem('refreshToken');
  return refreshToken;
}


export async function setTokens(tokens: refreshTokenResponse): Promise<void> {
  await AsyncStorage.multiSet([
    ['accessToken', tokens.token],
    ['refreshToken', tokens.refreshToken],
  ]);
}


export async function clearTokens(): Promise<void> {
  await AsyncStorage.multiRemove(['accessToken', 'refreshToken']);
}
