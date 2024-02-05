import { gql, useQuery } from "@apollo/client";
import { List, Title } from "@mantine/core";
import { useTranslation } from "next-i18next";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/router";
import slugify from "slugify";
import NewRoleWrapper from "./NewRoleWrapper";
import RoleListItem from "./RoleListItem";
export const gQlQuery = gql`
  query roles {
    roles {
      totalCount
      nodes {
        ... on Role {
          id
          name
          canBeDeleted
        }
      }
    }
  }
`;

function RolesWidgets() {
  const { t } = useTranslation();
  const params = useSearchParams();
  const router = useRouter();
  const routeSlug = params.get("slug");
  const { loading, error, data, refetch } = useQuery(gQlQuery);

  const roles = (data && data.roles.nodes) || [];

  if (roles.length > 1 && !routeSlug) {
    let slug = "/admin/accesses-management/";
    const roleName = slugify(roles[0].name).toLowerCase();
    slug = slug + roles[0].id + "-" + roleName;
    router.push(slug);
  }

  return (
    <List>
      <Title order={4} className="m-2">
        {t("accesses:role", { count: roles.length })}
      </Title>
      {error && (
        <RoleListItem
          disabled={true}
          handler={null}
          role={{
            id: 0,
            name: t("accesses:errors.loading"),
            icon: "error",
          }}
        />
      )}
      {loading && (
        <RoleListItem
          handler={null}
          disabled={true}
          role={{
            id: 0,
            name: t("loading"),
            icon: "more_horiz",
          }}
        />
      )}
      {roles.map((role, key) => (
        <RoleListItem handler={null} disabled={false} key={key} role={role} />
      ))}
      <NewRoleWrapper refetch={refetch} loading={loading} />
    </List>
  );
}

export default RolesWidgets;
