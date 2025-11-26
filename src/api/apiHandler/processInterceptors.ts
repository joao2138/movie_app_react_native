import { HTTPError } from "ky";
import { globalInterceptors } from "../interceptors/globalInterceptor";
import { ErrorHandler, Interceptors } from "./ErrorHandlerType";


type Props = {
  interceptors: Interceptors;
  error: Error
}

export const handleInterceptors = async ({ interceptors, error }: Props) => {
  const parsedBody = await ParseToJson(error);

  const interceptorsJoin = getInterceptors(interceptors);

  for (const interceptor of interceptorsJoin) {
    const shouldHandle = await interceptor.predicate(error, parsedBody);

    if (shouldHandle) {
      await interceptor.handler(error, parsedBody);
      return true;
    }
  }

  return false;
}

const getInterceptors = (interceptors: Interceptors): ErrorHandler[] => {
  if (interceptors) {
    return Array.isArray(interceptors) ?
      [...interceptors, ...globalInterceptors] : [interceptors, ...globalInterceptors]
  }
  
  return globalInterceptors
}



type propJson = (erro: Error) => Promise<any> | null

const ParseToJson: propJson = async (erro: Error) => {
  if (erro instanceof HTTPError) {
    try {
      return await erro.response.json();
      //
    } catch (parseError) {
      console.error("[processInterceptors] erro ao ler corpo da resposta");
      console.error("[processInterceptors] message:", (parseError as any)?.message);
      return null;
    }
  }
}