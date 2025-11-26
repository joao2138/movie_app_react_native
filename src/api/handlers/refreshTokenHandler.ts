import ky, { HTTPError, KyRequest, KyResponse, NormalizedOptions } from "ky";
import { getAccessToken, getRefreshToken, setTokens } from "../apiProvider/tokenStore";
import { refreshSingleton } from "./refreshSingleton";


export const refreshTokenHandler = async (
  request: KyRequest,
  options: NormalizedOptions,
  response: KyResponse
) => {

  if (response.status !== 401) return response;

  const refreshToken = await getRefreshToken();
  if (!refreshToken) return response;

  const currentToken = await getAccessToken();
  if (!currentToken) return response;

  //preciso de uma copia da resposta, pois o ky
  //só permite ler o stream uma unica vez
  //e após o refreshTokenHandler, ele pode impactar nos
  //outros interceptadores
  const clonedResponse = response.clone();

  const body = await clonedResponse.json();

  const isTokenExpirated = body?.errorCode == "token_expired";

  if (!isTokenExpirated) return response;

  try {
    const refreshTokensJson = await refreshSingleton(currentToken, refreshToken);

    await setTokens(refreshTokensJson);

    return ky(request, {
      ...options,
      headers: {
        Authorization: `Bearer ${refreshTokensJson.token}`,
      }
    });
    //
  } catch (err) {
    if (err instanceof HTTPError) {
      console.log(`[refreshTokenHandler] HTTPERROR: ${err.message}`);
      // 
    }
    else {
      console.error(`[refreshTokenHandler] erro inesperado`);
      console.error(err);
    }
    return response;
  }
};

