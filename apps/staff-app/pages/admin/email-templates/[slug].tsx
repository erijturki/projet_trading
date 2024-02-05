import EmailTemplatesContent from "@app/components/EmailTemplates/EmailTemplatesContent";
import Head from "@app/components/Head";
import { withTranslations } from "@exiry/HOC/withTranslations";
import { useTranslation } from "next-i18next";

export default function ContractUpdatePage() {
  const { t } = useTranslation("emails");

  return (
    <>
      <Head options={{ title: t("title") }} />
      <EmailTemplatesContent />
    </>
  );
}

export const getServerSideProps = withTranslations(undefined, ["emails"]);
