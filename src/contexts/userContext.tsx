import { HTTPError } from "ky";
import React, { createContext, ReactNode, useContext, useState } from "react";
import { useApiHandler } from "../api/apiHandler/useApiHandler";
import { Api } from "../api/apiProvider/api.Ky";
import { getAccessToken } from "../api/apiProvider/tokenStore";
import { showErrorToast } from "../components/toastBar/CustomToastApi";

export interface UserData {
  id: string;
  userName: string;
  email: string | null | undefined;
  createdAt: string;
  userType: string;
}

export interface UserContextType {
  user: UserData | null;
  isLoading: boolean;
  fetchUser: () => Promise<void>;
}

export const UserContext = createContext<UserContextType | undefined>(
  undefined
);

interface UserProviderProps {
  children: ReactNode;
}

export const UserProvider = ({ children }: UserProviderProps) => {
  const [user, setUser] = useState<UserData | null>(null);

  const { isLoading, onSuccess } = useApiHandler({
    interceptors: interceptor,
    apiFN: async () => await Api("api/Account/profile").json<UserData>(),
  });

  const fetchUser = async () => {
    await onSuccess(async (response) => {
      setUser(response);
    });
  };

  const contextValue: UserContextType = {
    user,
    isLoading,
    fetchUser,
  };

  return (
    <UserContext.Provider value={contextValue}>{children}</UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);

  if (context === undefined) {
    throw new Error("useUser deve ser usado dentro de um UserProvider");
  }

  return context;
};

const interceptor = {
  predicate: async (err: Error) =>
    err instanceof HTTPError && (await getAccessToken()) != null,
  handler: (err: Error) =>
    showErrorToast(`Ocorreu um erro ao buscar dados do usuario`, err.message),
};
