import { defaultFallbackError } from "@/src/api/apiHandler/defaultFallBack";
import { useCallback, useState } from "react";
import { Interceptors } from "./ErrorHandlerType";
import { handleInterceptors } from "./processInterceptors";

type ApiHandler<TResult> = () => Promise<TResult>;

type FallbackFunction = (error: unknown) => void;

type UseApiHandlerParams<TResult> = {
  apiFN: ApiHandler<TResult>;
  interceptors?: Interceptors;
  fallbackFN?: FallbackFunction;
};

export function useApiHandler<TResult>({
  apiFN,
  interceptors,
  fallbackFN = defaultFallbackError,
}: UseApiHandlerParams<TResult>) {
  const [isLoading, setIsLoading] = useState(false);

  const onSuccess = useCallback(
    async (func?: (data: TResult) => void | Promise<void>) => {
      setIsLoading(true);

      try {
        const result = await apiFN();
        return await func?.(result);

      } catch (error) {
        if (error instanceof Error) {
          const handled = await handleInterceptors({
            interceptors: interceptors,
            error: error
          });

          if (handled) return;
        }

        fallbackFN(error);
        return;
      } finally {
        setIsLoading(false);
      }
    },
    [apiFN, interceptors, fallbackFN]
  );

  return { isLoading, onSuccess };
}
