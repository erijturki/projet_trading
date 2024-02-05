import { ColorScheme } from "@mantine/core";
import {
  createContext,
  Dispatch,
  SetStateAction,
  useContext,
  useEffect,
} from "react";
import { useAuthContext } from "./AuthContext";

export interface ColorSchemaContext {
  mode: ColorScheme;
  setMode: Dispatch<SetStateAction<ColorScheme>>;
}

const ColorSchemaContext = createContext<ColorSchemaContext | null>(null);

interface Props {
  children: (mode: ColorScheme) => JSX.Element;
}

export function ColorSchemaContextProvider({ children }: Props) {
  const { mode, setMode } = useAuthContext();

  useEffect(() => {
    if (!document) return;
    if (mode === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [mode]);

  return (
    <ColorSchemaContext.Provider value={{ mode, setMode }}>
      {children(mode)}
    </ColorSchemaContext.Provider>
  );
}

export function useColorSchemaContext() {
  const state = useContext(ColorSchemaContext);

  if (state === undefined) {
    throw new Error(
      "useColorSchemaContext must be used within a ColorSchemaContextProvider"
    );
  }

  return state;
}

export default ColorSchemaContext;
