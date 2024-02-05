import Head from "@app/components/Head";
import { UsersTableContainer } from "@app/components/UserManagement/TableContext";
import UserList from "@app/components/UserManagement/UserList";
import { withTranslations } from "@exiry/HOC/withTranslations";
import { useTranslation } from "next-i18next";

function UserManagement() {
  const { t } = useTranslation("user");

  return (
    <>
      <Head options={{ title: t("users") }} />
      <UsersTableContainer>
        <UserList />
      </UsersTableContainer>
    </>
  );
}
export const getServerSideProps = withTranslations(undefined, ["user"]);

export default UserManagement;
