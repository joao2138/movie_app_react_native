import { showInfoToast } from "@/src/components/toastBar/CustomToastApi";
import { router } from "expo-router";
import { HTTPError, TimeoutError } from "ky";
import { getAccessToken } from "../apiProvider/tokenStore";

export const globalInterceptors = [
  {
    predicate: (err: Error, body: any) =>
      err instanceof HTTPError && body?.errorCode === "validation_problem",

    handler: (_: Error, body: any) => {
      const erro =
        (body?.errors?.[0] as string) ??
        (body?.message as string) ??
        "Erro de validação";
      showInfoToast(erro);
    }
  },
  {
    predicate: (err: Error) => {
      const message = err.message.toLowerCase();
      const networkErr = message.includes("failed to fetch") || message.includes("network request failed")
      return (err instanceof TypeError || err instanceof TimeoutError) || networkErr
    },
    handler: (err: Error) => {
      router.push({
        pathname: "/(erro)/errorView",
        params: { message: err.message }
      });
    }
  },
  {
    predicate: (err: Error, body: any) =>
      err instanceof HTTPError && body?.errorCode === "internal_server_error",

    handler: (_: Error, body: any) => {
      const erro =
        (body?.errors?.[0] as string) ??
        (body?.message as string) ??
        "Ocorreu um erro interno no servidor";

      router.push({
        pathname: "/(erro)/errorView",
        params: { message: erro }
      });
    },
  },
  {
    predicate: async (err: Error, body: any) =>
      err instanceof HTTPError && err.response.status == 401 &&
      await getAccessToken() == null && body?.errorCode == "unauthorized",

    handler: () => {
      console.log("usuário não autenticado");
      router.navigate("/login/login");
    }
  },
  {
    predicate: (err: Error, body: any) =>
      err instanceof HTTPError && err.response.status == 401
      && (body?.errorCode == "token_expired" || body?.errorCode == "invalid_refresh_token"),
    
    handler: () => {
      showInfoToast("Ocorreu um problema ao renovar a sessão");
      router.navigate("/login/login");
    }
  },
  {
    predicate: (err: Error, body: any) =>
      err instanceof HTTPError && body?.errorCode == "movie_not_found",
    handler: () =>
      showInfoToast("Ocorreu um problema ao salvar filme nos favoritos")
  },

];