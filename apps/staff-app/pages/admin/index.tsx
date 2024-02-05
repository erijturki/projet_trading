import Head from "@app/components/Head";
import { withTranslations } from "@exiry/HOC/withTranslations";
import { useTranslation } from "next-i18next";
import AdminContent from "../../src/components/Admin/AdminContent";

export default function Admin() {
  const { t } = useTranslation("navigation");

  return (
    <>
      <Head options={{ title: t("administration") }} />
      <AdminContent />
    </>
  );
}

export const getServerSideProps = withTranslations();
