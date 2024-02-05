import EmailTemplatesContent from "@app/components/EmailTemplates/EmailTemplatesContent";
import Head from "@app/components/Head";
import { withTranslations } from "@exiry/HOC/withTranslations";
import { useTranslation } from "next-i18next";

function EmailTemplates() {
  const { t } = useTranslation("emails");

  return (
    <div>
      <Head options={{ title: t("title") }} />
      <EmailTemplatesContent />
    </div>
  );
}
export const getServerSideProps = withTranslations(undefined, ["emails"]);

export default EmailTemplates;
