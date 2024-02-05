import Head from "@app/components/Head";
import { withTranslations } from "@exiry/HOC/withTranslations";
import { useTranslation } from "next-i18next";
import Error404 from "src/sections/error/404/Error404";

function Custom404() {
  const { t } = useTranslation();
  return (
    <>
      <Head
        options={{
          title: t("404.title"),
          description: t("404.description"),
        }}
      />
      <Error404 />
    </>
  );
}

export const getStaticProps = withTranslations();

export default Custom404;
