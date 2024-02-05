import Head from "@app/components/Head";
import { TableHeader } from "@app/components/Headers";
import { withTranslations } from "@exiry/HOC/withTranslations";
import { Card } from "@mantine/core";
import { useTranslation } from "next-i18next";
import RolesWidget from "../../../src/components/AccessManagement/RolesWidget";
import Table from "../../../src/components/AccessManagement/Table";

export default function AccessesTable() {
  const { t } = useTranslation("accesses");

  return (
    <>
      <Head options={{ title: t("accesses") }} />
      <TableHeader
        backString={t("navigation:administration")}
        backUrl="/admin"
        title={t("accesses")}
        subtitle={t("accesses_description")}
      />
      <Card
        padding="sm"
        className="overflow-visible flex flex-col lg:flex-row gap-4"
      >
        <RolesWidget />
        <Table />
      </Card>
    </>
  );
}

export const getServerSideProps = withTranslations(undefined, ["accesses"]);
