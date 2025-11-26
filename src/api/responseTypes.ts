export interface refreshTokenResponse{
  refreshToken: string;
  token: string;
}



export interface ErrorResponse{
  message: string,
  instance: string,
  errorCode: string,
  erros: string[]
}