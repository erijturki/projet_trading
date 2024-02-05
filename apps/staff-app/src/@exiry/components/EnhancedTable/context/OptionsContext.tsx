import { createContext, useContext } from "react";
import {
  AsyncTableOptions,
  EnhancedTableClasses,
  EnhancedTableOptions,
} from "../EnhancedTable";

export interface OptionsContextValues {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  options: EnhancedTableOptions<any>;
  classes: EnhancedTableClasses;
  async?: AsyncTableOptions;
}

const OptionsContext = createContext<OptionsContextValues | null>(null);

export function useOptions() {
  const state = useContext(OptionsContext);

  if (state === undefined) {
    throw new Error(
      "useOptionsContext must be used within a OptionsContextProvider"
    );
  }

  return state;
}

export default OptionsContext;
