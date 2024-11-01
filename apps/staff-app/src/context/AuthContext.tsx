import { gql, useMutation, useQuery } from "@apollo/client";
import { ColorScheme } from "@mantine/core";
import {
  Dispatch,
  ReactNode,
  SetStateAction,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import Cookies from "universal-cookie";
import { loginDataFields } from "../query/login";

const cookies = new Cookies();

interface LoginData {
  token: string;
  user: User;
}

interface Role {
  id: string;
  name: string;
  scopesGroups: ScopesGroup[];
}
export interface ScopesGroup {
  id: string;
  name: string;
  slug: string;
  scopes: Scope[];
}
export interface Scope {
  id: string;
  slug: string;
  nameEn: string;
  nameFr: string;
  granted: boolean;
}

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  direction: "LTR" | "RTL" | null;
  phoneNumber: string | null;
  language: string;
  profileImage: string;
  mode: string;
  role?: Role;
  isAdmin?: boolean;
}

type ModalTab = "login" | "sign-up" | "forget-password";

interface AuthContext {
  user: User | null;
  setUser: Dispatch<SetStateAction<User | null>>;
  scopeGroups: ScopesGroup[];
  modelTab: ModalTab | null;
  setModalState: Dispatch<SetStateAction<ModalTab | null>>;
  token: string;
  setLocalToken: (token?: string) => void;
  logout: () => void;
  loading: boolean;
  isChoseUserTypeModalOpen: boolean;
  setChoseUserTypeModalOpen: Dispatch<SetStateAction<boolean>>;
  handleLoginData: (data: LoginData) => void;
  mode: ColorScheme;
  setMode: Dispatch<SetStateAction<ColorScheme>>;
  lightLogo: string;
  darkLogo: string;
  loadingLogo: boolean;
  setLightLogo: Dispatch<SetStateAction<string>>;
  setDarkLogo: Dispatch<SetStateAction<string>>;
}

interface UseAuthContext extends AuthContext {
  authHeader: () => {
    authorization?: string;
  };
  handleLogin: (token: string, user: User) => void;
}

interface AuthContextProviderProps {
  children: ReactNode;
}

const AuthContext = createContext<AuthContext | null>(null);

export const LOGGED_USER_QUERY = gql`
  ${loginDataFields}
  mutation me {
    loginWithToken {
      ...LoginDataFields
      __typename
    }
  }
`;
export const MY_LOGO = gql`
  query LogoOptions {
    logoOptions {
      name
      value
    }
  }
`;

const loginPath = "/auth/login";

export function AuthContextProvider({ children }: AuthContextProviderProps) {
  const [signInWithToken, { loading }] = useMutation(LOGGED_USER_QUERY);

  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string>("");
  const [modelTab, setModalState] = useState<ModalTab | null>(null);
  const [isChoseUserTypeModalOpen, setChoseUserTypeModalOpen] = useState(false);
  const [mode, setMode] = useState<ColorScheme>("light");
  const [lightLogo, setLightLogo] = useState<string>("");
  const [darkLogo, setDarkLogo] = useState<string>("");
  const { data, loading: loadingLogo } = useQuery(MY_LOGO);

  const setLocalToken = (_token?: string) => {
    if (_token) {
      cookies.set("tkr_auth_token", _token, { path: "/" });
      if (_token !== token) {
        setToken(_token);
      }
    } else {
      cookies.set("tkr_auth_token", "", {
        expires: new Date(0),
        path: "/",
      });
    }
  };

  const logout = () => {
    setLocalToken();
    window.location.href = loginPath;
    setUser(null);
    setToken("");
  };

  const handleLoginData = (loginData: LoginData) => {
    if (loginData) {
      setMode(loginData.user.mode === "dark" ? "dark" : "light");
      setLocalToken(loginData.token);
      setUser(loginData.user);
    }
  };
  useEffect(() => {
    // setLightLogo(data?.logoOptions?.[0].value);
    // setDarkLogo(data?.logoOptions?.[1].value);
    setLightLogo("");
    setDarkLogo("");
  }, [data]);

  useEffect(() => {
    const localToken =
      typeof window !== "undefined" && cookies.get("tkr_auth_token");
    if (localToken) {
      signInWithToken()
        .then(({ data }) => {
          handleLoginData(data?.loginWithToken || null);
        })
        .catch((error) => {
          if (process.env.NODE_ENV !== "production") {
            console.error(error);
          }
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        scopeGroups: user?.role?.scopesGroups,
        modelTab,
        setModalState,
        token,
        setLocalToken,
        logout,
        loading,
        isChoseUserTypeModalOpen,
        setChoseUserTypeModalOpen,
        handleLoginData,
        mode,
        setMode,
        lightLogo,
        setLightLogo,
        darkLogo,
        setDarkLogo,
        loadingLogo,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext(): UseAuthContext {
  const state = useContext(AuthContext);

  if (!state) {
    throw new Error("useAuthContext must be used within a AuthContextProvider");
  }

  const authHeader = () => {
    // Get the token from the client side
    let token = null;
    if (typeof window !== "undefined") {
      token = cookies.get("tkr_auth_token") || null;
    }
    if (!token) return {};
    return {
      authorization: token ? `Bearer ${token}` : "",
    };
  };

  const handleLogin = (token: string, user: User) => {
    state.setUser(user);
    state.setMode(user.mode === "dark" ? "dark" : "light");
    state.setLocalToken(token);
    state.setModalState(null);
  };

  return { ...state, authHeader, handleLogin };
}

export default AuthContext;
