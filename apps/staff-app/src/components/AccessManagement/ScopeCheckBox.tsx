import { gql, useMutation } from "@apollo/client";
import { Checkbox, Loader, Text } from "@mantine/core";
import { useTranslation } from "next-i18next";

interface Scope {
  id: string;
  slug: string;
  granted: boolean;
  nameEn: string;
  nameFr: string;
}

interface Props {
  scope: Scope;
  loading: boolean;
  roleId: string;
}

const TOGGLE_SCOPE = gql`
  mutation ToggleScopeWithRoleId($roleId: ID!, $scopeId: ID!) {
    toggleScopeWithRoleId(roleId: $roleId, scopeId: $scopeId) {
      id
      granted
    }
  }
`;

export default function ScopeCheckBox(props: Props) {
  const { scope, roleId } = props;
  const { t } = useTranslation("accesses");

  const [execToggle, { loading }] = useMutation(TOGGLE_SCOPE);

  const handleToggle = (scopeId: string) => {
    execToggle({ variables: { roleId, scopeId } });
  };

  const isLoading = props.loading || loading;

  return (
    <div className="flex gap-2 items-center">
      {isLoading ? (
        <Loader size={20} />
      ) : (
        <Checkbox
          id={`checkbox-scope-${scope.id}`}
          checked={scope.granted}
          onChange={() => handleToggle(scope.id)}
        />
      )}
      <Text component="label" size="sm" htmlFor={`checkbox-scope-${scope.id}`}>
        {t(scope.slug)}
      </Text>
    </div>
  );
}
