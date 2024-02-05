import { gql, useMutation } from "@apollo/client";

interface Option {
  name: string;
  value: string;
}

export interface OptionsQuery {
  options: Option[];
}

export const GET_OPTIONS = gql`
  query GetOptions {
    options {
      name
      value
    }
  }
`;

interface MutationResult {
  updateOptions: Option[];
}

interface MutationVariables {
  data: OptionInput[];
}

export interface OptionInput {
  name: string;
  value: string | string[];
}

export const ADD_OPTION = gql`
  mutation UpdateOption($data: [OptionInput!]!) {
    updateOptions(data: $data) {
      name
      value
    }
  }
`;

export function useOptionMutation() {
  return useMutation<MutationResult, MutationVariables>(ADD_OPTION);
}
