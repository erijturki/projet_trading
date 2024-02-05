import withAccess from "@exiry/HOC/withAccess";
import { Button } from "@mantine/core";

import { useTranslation } from "next-i18next";

function CreateNewUserButton(props) {
  const { t } = useTranslation();
  const { open } = props;

  return (
    <>
      <Button onClick={open} className="whitespace-no-wrap">
        {t("common:create")}
      </Button>
    </>
  );
}
export default withAccess(CreateNewUserButton, {
  slug: "users",
  scope: "create",
});
