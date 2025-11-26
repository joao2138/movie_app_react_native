import ky from "ky";
import { defaultUrl, refreshEndPoint } from "../apiProvider/defaultUrl";
import { clearTokens, setTokens } from "../apiProvider/tokenStore";
import { refreshTokenResponse } from "../responseTypes";

let tokenRefreshPromise: Promise<refreshTokenResponse> | null = null;

// a função refreshSingleton fuciona como um unico ponto
// para a renovação de tokens

// a renovação funciona de um jeito simples: cada requisição que retornar 401
// aciona a função refreshTokenHandler, faz a renovação e re-faz a requisição original.
// mas, se refreshTokenHandler não conseguir renovar, o token atual é apagado.
// percebi que as vezes o usuario era desconectado do nada.
// acontece que, pode ocorrer de 2 ou mais requests acontecerem ao mesmo tempo
// e retornarem 401
// e todos irão disparar a função refreshTokenHandler
// o primeiro request é concluido, mas o segundo tenta usar
// um refreshToken que já foi usado, e o servidor retorna 401
// mesmo que o token tenha sido renovado, a segunda função que chamou
// refreshTokenHandler irá apagar os tokens e desconectar o usuario.
// refreshSingleton guarda uma promise, e retorna essa mesma promise
// para as demais requisições que vierem, como se fosse uma especie de "fila"
// quando haver a renovação, a mesma resposta é devolvida para todos os
// requests que chamaram refreshTokenHandler

export const refreshSingleton = (currentToken: string, refreshToken: string): Promise<refreshTokenResponse> => {
    if (tokenRefreshPromise) {
        console.log('[refreshSingleton] renovação em curso');
        return tokenRefreshPromise;
    }

    console.log('[refreshSingleton] Iniciando nova renovação de token.');

    const refreshExecution = ky.post(`${defaultUrl}/${refreshEndPoint}`, {
        json: { refreshToken: refreshToken },
        headers: {
            Authorization: `Bearer ${currentToken}`,
        }
    })
    .json<refreshTokenResponse>()
    .then(async (refreshTokensJson) => {
        await setTokens(refreshTokensJson);

        console.log(`[refreshSingleton] TOKEN RENOVADO`);
        return refreshTokensJson;
    })
    .catch(async (err) => {
        console.log('[refreshSingleton] Falha na renovação do token');

        await clearTokens();
        throw err; 
    })
    .finally(() => {
        tokenRefreshPromise = null; 
    });

    tokenRefreshPromise = refreshExecution;   
    return refreshExecution;
};
