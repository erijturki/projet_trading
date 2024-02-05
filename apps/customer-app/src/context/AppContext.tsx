import {
  createContext,
  Dispatch,
  SetStateAction,
  useContext,
  useState,
} from "react";

export interface AppContext {
  showLogo: boolean;
  setShowLogo: Dispatch<SetStateAction<boolean>>;
  headerClasses: string | null;
  setHeaderClasses: Dispatch<SetStateAction<string | null>>;
}

const AppContext = createContext<AppContext | null>(null);

export function AppContextProvider({ children }) {
  const [showLogo, setShowLogo] = useState(true);
  const [headerClasses, setHeaderClasses] =
    useState<AppContext["headerClasses"]>(null);

  return (
    <AppContext.Provider
      value={{ showLogo, setShowLogo, headerClasses, setHeaderClasses }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const state = useContext(AppContext);

  if (state === undefined) {
    throw new Error("useAppContext must be used within a AppContextProvider");
  }

  return state;
}

export default AppContext;
