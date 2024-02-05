import {
  createContext,
  Dispatch,
  SetStateAction,
  useContext,
  useState,
} from "react";

export interface KpiState {
  startDate: Date;
  endDate: Date;
  contractId: string;
  businessUnitId: string;
  supportProductId: string;
  customerId: string;
  collaboratorId: string;
}

interface KPIsContextInterface {
  kpiData: KpiState;
  setKpiData: Dispatch<SetStateAction<KpiState>>;
}

const KPIsContext = createContext<KPIsContextInterface>(null);

export const KPIsProvider = KPIsContext.Provider;

export const initialState: KpiState = {
  startDate: null,
  endDate: null,
  contractId: "",
  businessUnitId: "",
  supportProductId: "",
  customerId: "",
  collaboratorId: "",
};

export function KPIsContainer(props) {
  const [kpiData, setKpiData] = useState<KpiState>(initialState);

  return (
    <KPIsProvider
      value={{
        kpiData,
        setKpiData,
      }}
    >
      {props.children}
    </KPIsProvider>
  );
}

export function useKPIsContext() {
  const state = useContext(KPIsContext);

  if (state === undefined) {
    throw new Error("useKPIsContext must be used within a KPIsContextProvider");
  }

  return state;
}

export default KPIsContext;
