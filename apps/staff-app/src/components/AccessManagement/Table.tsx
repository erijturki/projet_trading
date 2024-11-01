/* eslint-disable @typescript-eslint/no-explicit-any */
import { gql, useMutation, useQuery } from "@apollo/client";
import { Button } from "@mantine/core";
import { useTranslation } from "next-i18next";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import ScopeGroupComponent from "./ScopeGroupComponent";

const gQlQuerys = gql`
  query Scopes($roleId: ID!) {
    scopes(roleId: $roleId) {
      id
      name
      slug
      scopes {
        id
        slug
        granted
        nameEn
        nameFr
      }
    }
  }
`;
const ACTIVE_ALL_PRIVILEGE = gql`
  mutation GrantAllScopesToRoleId($roleId: ID!) {
    grantAllScopesToRoleId(roleId: $roleId)
  }
`;
const DISABLE_ALL_PRIVILEGE = gql`
  mutation DenyAllScopesToRoleId($roleId: ID!) {
    denyAllScopesToRoleId(roleId: $roleId)
  }
`;

function AccessesTable() {
  const { t } = useTranslation("accesses");
  const [scopesList, setScopesList] = useState([]);
  const [execActiveAll, { loading: loadingActiveAll }] =
    useMutation(ACTIVE_ALL_PRIVILEGE);
  const [execDisableAll, { loading: loadingDisableAll }] = useMutation(
    DISABLE_ALL_PRIVILEGE
  );

  const params = useSearchParams();

  const slug = params.get("slug");
  let roleId = "";
  if (slug) {
    const myArray = slug.split("-");
    roleId = myArray[0];
  } else {
    roleId = "1";
  }

  // const roleId = parseInt(params.get("slug")) || 1;
  const { data, refetch } = useQuery(gQlQuerys, {
    variables: { roleId },
    notifyOnNetworkStatusChange: true,
    fetchPolicy: "no-cache",
    skip: !roleId,
  });
  useEffect(() => {
    setScopesList(data?.scopes);
  }, [data]);

  const handleActiveAll = () => {
    execActiveAll({ variables: { roleId } }).then(() => {
      refetch();
    });
  };
  const handleDisableAll = () => {
    execDisableAll({ variables: { roleId } }).then(() => {
      refetch();
    });
  };
  const allLoading = loadingActiveAll || loadingDisableAll;

  return (
    <div className="w-full">
      <Button.Group className="mb-3 justify-end">
        <Button onClick={handleActiveAll} variant="subtle" color="blue">
          {t("select_all")}
        </Button>
        <Button onClick={handleDisableAll} variant="subtle" color="red">
          {t("disable_all")}
        </Button>
      </Button.Group>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
        {scopesList?.map((scopeGroup, index) => (
          <ScopeGroupComponent
            key={index}
            scopeGroup={scopeGroup}
            loading={allLoading}
            roleId={roleId}
          />
        ))}
      </div>
    </div>
  );
}

export default AccessesTable;
