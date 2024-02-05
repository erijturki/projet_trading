import { useTranslation } from "next-i18next";
import { TableHeader } from "../Headers";
import EmailTemplatesTable from "./EmailTemplatesTable";

function EmailTemplatesContent() {
  const { t } = useTranslation("emails");

  return (
    <>
      <TableHeader
        title={t("title")}
        backString={t("navigation:administration")}
        backUrl="/admin"
      />
      <EmailTemplatesTable />
    </>
  );
}

export default EmailTemplatesContent;
