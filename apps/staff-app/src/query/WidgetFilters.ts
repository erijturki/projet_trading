import { gql } from "@apollo/client";

export interface FilterQueryDashboard {
  ticketsFiltersDashboard: TicketsFiltersDashboard;
}

export interface TicketsFiltersDashboard {
  businessUnits: BusinessUnit[];
  products: Product[];
  collaborators: Collaborator[];
  customers: Customer[];
}

export interface BusinessUnit {
  value: string;
  name: string;
}

export interface Product {
  value: string;
  name: string;
}

export interface Collaborator {
  name: string;
  value: string;
}

export interface Customer {
  value: string;
  name: string;
}

export const FILTER_QUERY_DASHBOARD = gql`
  query TicketsFiltersDashboard {
    ticketsFiltersDashboard {
      businessUnits {
        value
        name
      }
      products {
        value
        name
      }

      collaborators {
        name
        value
      }
      customers {
        value
        name
      }
    }
  }
`;
